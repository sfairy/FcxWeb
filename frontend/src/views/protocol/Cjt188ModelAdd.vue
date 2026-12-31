<template>
<a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
  <a-card :body-style="{padding:'24px 32px'}" :bordered="false">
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
          <a-form-item :label="$t('dataModel.modbusModel.connection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select autocomplete="autocomplete" v-decorator="['modbusConnectType',{rules:[{required:true,message:$t('dataModel.modbusModel.connection'),whitespace:true}]}]" @change="handleSelectChange">
              <a-select-option value="Serial">
                {{ $t('dataModel.modbusModel.SerialConnection') }}</a-select-option>
                <a-select-option value="TCPClient">
                  {{ $t('dataModel.modbusModel.TCPClientConnection') }}</a-select-option>
                  <a-select-option value="TCPServer">
                    {{ $t('dataModel.modbusModel.TCPServerConnection') }}</a-select-option>
                  </a-select>
                </a-form-item>
                <a-form-item :label="$t('dataModel.TimeOut')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <a-input v-decorator="['timeout',{rules:[{required:true,message:$t('dataModel.TimeOut'),whitespace:true,initialValue:'1000'}]}]">
                  </a-input>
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
                    <template v-if="'Serial'==modbusConnectType">
                      <div>
                        <a-form-item :label="$t('dataModel.modbusModel.SerialConnection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                          <a-select v-decorator="['SerialPort',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialConnection'),whitespace:true}]}]">
                            <template v-for="item in COMList">
                              <a-select-option :value="item" :key="item">
                                {{ item }}</a-select-option>
                              </template>
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t('dataModel.modbusModel.SerialBaud')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                            <a-select v-decorator="['SerialPortBaud',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialBaud'),whitespace:true}]}]">
                              <template v-for="item in BaudList">
                                <a-select-option :value="item" :key="item">
                                  {{ item }}</a-select-option>
                                </template>
                              </a-select>
                            </a-form-item>
                            <a-form-item :label="$t('dataModel.modbusModel.SerialPortDataBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                              <a-select v-decorator="['SerialPortDataBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortDataBit'),whitespace:true}]}]">
                                <template v-for="item in SerialDataBitList">
                                  <a-select-option :value="item" :key="item">
                                    {{ item }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t('dataModel.modbusModel.SerialPortVerifyBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-select v-decorator="['SerialPortVerifyBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortVerifyBit'),whitespace:true}]}]">
                                  <template v-for="item in SerialVerifyList">
                                    <a-select-option :value="item" :key="item">
                                      {{ item }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                                <a-form-item :label="$t('dataModel.modbusModel.SerialPortStopBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-select v-decorator="['SerialPortStopBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortStopBit'),whitespace:true}]}]">
                                    <template v-for="item in SerialStopBitList">
                                      <a-select-option :value="item" :key="item">
                                        {{ item }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                  <a-form-item :label="$t('dataModel.modbusModel.SerialPortFlow')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                    <a-select v-decorator="['SerialPortFlow',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortFlow'),whitespace:true}]}]">
                                      <template v-for="item in SerialFlowList">
                                        <a-select-option :value="item" :key="item">
                                          {{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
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

<script>import * as modbusApi from "@/api/services/ModbusApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "ModbusModelAdd",
  data: function () {
    return {
      error: "",
      COMList: [],
      configurationModel: [],
      displayPageList: [],
      BaudList: ["1200", "2400", "4800", "9600", "19200", "38400", "115200"],
      SerialDataBitList: ["5", "6", "7", "8"],
      SerialStopBitList: ["1", "2", "1.5"],
      SerialFlowList: ["None", "XOn/XOff", "RTS/CTS"],
      ModbusSerialMode: ["RTU", "ASCII"],
      ModbusTCPMode: ["RTU", "ASCII", "TCP/IP"],
      SerialVerifyList: ["None", "Even", "Odd"],
      modbusConnectType: "Serial",
      messageShowLoad: false,
      form: this.$form.createForm(this),
      version: 1,
      fieldValue: 1
    };
  },
  mounted: function () {
    this.getConfigurationModel();
    this.getCommList();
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
    onSubmit: function (event) {
      var componentInstanceTertiary = this;
      event.preventDefault();
      var componentInstanceQuaternary = this;
      this.form.validateFields(function (currentValue) {
        if (!currentValue) {
          componentInstanceTertiary.messageShowLoad = true;
          var entityRecord = {
            name: componentInstanceTertiary.form.getFieldValue("name"),
            dec: componentInstanceTertiary.form.getFieldValue("dec"),
            type: 490,
            gatherNumber: 0,
            port: parseInt(componentInstanceTertiary.form.getFieldValue("Port")),
            CJT188Timeout: parseInt(componentInstanceTertiary.form.getFieldValue("timeout")),
            CJT188DataFormat: componentInstanceTertiary.form.getFieldValue("DataFormat"),
            configUid: componentInstanceTertiary.form.getFieldValue("configurationModel"),
            PageUUID: componentInstanceTertiary.form.getFieldValue("configurationPageUUID"),
            CJT188TCPClientIpaddress: componentInstanceTertiary.form.getFieldValue("IpAddress"),
            CJT188ConnectType: componentInstanceTertiary.form.getFieldValue("modbusConnectType"),
            CJT188ConnectMode: componentInstanceTertiary.form.getFieldValue("ModbusType"),
            CJT188ConnectCOMName: componentInstanceTertiary.form.getFieldValue("SerialPort"),
            CJT188SerialBaud: parseInt(componentInstanceTertiary.form.getFieldValue("SerialPortBaud")),
            CJT188SerialBits: parseInt(componentInstanceTertiary.form.getFieldValue("SerialPortDataBit")),
            CJT188SerialParity: componentInstanceTertiary.form.getFieldValue("SerialPortVerifyBit"),
            CJT188SerialStopBits: componentInstanceTertiary.form.getFieldValue("SerialPortStopBit"),
            CJT188SerialFlow: componentInstanceTertiary.form.getFieldValue("SerialPortFlow")
          };
          modbusApi.modbusModelAdd(entityRecord).then(function (responseTertiary) {
            componentInstanceQuaternary.messageShowLoad = false;
            responseTertiary.data.code == 2002 && (componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("dataModel.modelAddSuccess"), 3), componentInstanceQuaternary.$router.push("/DeviceModel/CJT188Model"));
          }).catch(function () {
            componentInstanceQuaternary.messageShowLoad = false;
            componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/CJT188Model");
    },
    getCommList: function () {
      var componentInstanceQuinary = this;
      componentInstanceQuinary.messageShowLoad = true;
      this.$nextTick(function () {
        componentInstanceQuinary.form.setFieldsValue({
          timeout: "1000",
          modbusConnectType: componentInstanceQuinary.modbusConnectType,
          ModbusType: "RTU",
          DataFormat: "BigEndian",
          SerialPort: componentInstanceQuinary.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
      });
      modbusApi.comlist().then(function (responseQuaternary) {
        componentInstanceQuinary.COMList = responseQuaternary.data;
        componentInstanceQuinary.form.setFieldsValue({
          modbusConnectType: componentInstanceQuinary.modbusConnectType,
          ModbusType: "RTU",
          SerialPort: componentInstanceQuinary.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
        componentInstanceQuinary.messageShowLoad = false;
      });
    },
    handleSelectChange: function (fieldValue) {
      this.modbusConnectType = fieldValue;
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-0fd68811.css */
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
}
.disabled,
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
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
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
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-147af5d8.css */
.ant-form-item {
  margin-bottom: 5px;
}
</style>
