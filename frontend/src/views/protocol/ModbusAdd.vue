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
                        <a-form-item :label="$t('dataModel.modbusModel.ModbusType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                          <a-select v-decorator="['ModbusType',{rules:[{required:true,message:$t('dataModel.modbusModel.ModbusType'),whitespace:true}]}]">
                            <template v-for="item in ModbusSerialMode">
                              <a-select-option :value="item" :key="item">
                                {{ item }}</a-select-option>
                              </template>
                            </a-select>
                          </a-form-item>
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
                                  <template v-else>
                                    <template v-if="'TCPClient'==modbusConnectType">
                                      <div>
                                        <a-form-item :label="$t('dataModel.modbusModel.ModbusType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                          <a-select v-decorator="['ModbusType',{rules:[{required:true,message:$t('dataModel.modbusModel.ModbusType'),whitespace:true}]}]">
                                            <template v-for="item in ModbusTCPMode">
                                              <a-select-option :value="item" :key="item">
                                                {{ item }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </a-form-item>
                                        </div>
                                      </template>
                                      <template v-else>
                                        <template v-if="'TCPServer'==modbusConnectType">
                                          <div>
                                            <a-form-item :label="$t('dataModel.modbusModel.ModbusType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                              <a-select v-decorator="['ModbusType',{rules:[{required:true,message:$t('dataModel.modbusModel.ModbusType'),whitespace:true}]}]">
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
                                      </a-card>
                                    </a-spin>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as modbusApi from "@/api/services/ModbusApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
export default defineLooseComponent({
  name: "ModbusModelAdd",
  data: function(this: any) {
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
  mounted: function(this: any) {
    this.getConfigurationModel();
    this.getCommList();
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
    onSubmit: function(this: any, event?: any) {
      var componentInstanceTertiary = this;
      event.preventDefault();
      var componentInstanceQuaternary = this;
      this.form.validateFields(function(this: any, currentValue?: any) {
        if (!currentValue) {
          componentInstanceTertiary.messageShowLoad = true;
          var entityRecord: Record<string, any> = {
            name: componentInstanceTertiary.form.getFieldValue("name"),
            dec: componentInstanceTertiary.form.getFieldValue("dec"),
            type: 2,
            gatherNumber: 0,
            port: parseInt(componentInstanceTertiary.form.getFieldValue("Port")),
            timeout: parseInt(componentInstanceTertiary.form.getFieldValue("timeout")),
            DataFormat: componentInstanceTertiary.form.getFieldValue("DataFormat"),
            configUid: componentInstanceTertiary.form.getFieldValue("configurationModel"),
            PageUUID: componentInstanceTertiary.form.getFieldValue("configurationPageUUID"),
            modbusClientIpaddress: componentInstanceTertiary.form.getFieldValue("IpAddress"),
            modbusConnectType: componentInstanceTertiary.form.getFieldValue("modbusConnectType"),
            modbusConnectMode: componentInstanceTertiary.form.getFieldValue("ModbusType"),
            modbusCom: componentInstanceTertiary.form.getFieldValue("SerialPort"),
            serialBaud: parseInt(componentInstanceTertiary.form.getFieldValue("SerialPortBaud")),
            serialBits: parseInt(componentInstanceTertiary.form.getFieldValue("SerialPortDataBit")),
            serialParity: componentInstanceTertiary.form.getFieldValue("SerialPortVerifyBit"),
            serialStopBits: componentInstanceTertiary.form.getFieldValue("SerialPortStopBit"),
            serialFlow: componentInstanceTertiary.form.getFieldValue("SerialPortFlow")
          };
          modbusApi.modbusModelAdd(entityRecord).then(function(this: any, responseTertiary?: any) {
            componentInstanceQuaternary.messageShowLoad = false;
            responseTertiary.data.code == 2002 && (componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("dataModel.modelAddSuccess"), 3), componentInstanceQuaternary.$router.push("/DeviceModel/ModbusModel"));
          }).catch(function(this: any) {
            componentInstanceQuaternary.messageShowLoad = false;
            componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/ModbusModel");
    },
    getCommList: function(this: any) {
      var componentInstanceQuinary = this;
      componentInstanceQuinary.messageShowLoad = true;
      this.$nextTick(function(this: any) {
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
      modbusApi.comlist().then(function(this: any, responseQuaternary?: any) {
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
    handleSelectChange: function(this: any, fieldValue?: any) {
      this.modbusConnectType = fieldValue;
    }
  }
});
</script>
<style src="@/styles/views/protocol/ModbusAdd.css"></style>

