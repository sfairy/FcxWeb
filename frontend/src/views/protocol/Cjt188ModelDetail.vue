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
                                </a-spin>
                              </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as snmpApi from "@/api/services/SnmpApi";
import * as modbusApi from "@/api/services/ModbusApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
export default defineLooseComponent({
  name: "ModbusModelImport",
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
      form: this.$form.createForm(this)
    };
  },
  activated: function(this: any) {
    this.getCommList();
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
    getCommList: function(this: any) {
      var componentInstanceTertiary = this;
      modbusApi.comlist().then(function(this: any, responseTertiary?: any) {
        componentInstanceTertiary.COMList = responseTertiary.data;
        componentInstanceTertiary.getSingleModelDetail();
      });
    },
    getSingleModelDetail: function(this: any) {
      var componentInstanceQuaternary = this,
        uuidRecord: Record<string, any> = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      snmpApi.snmpmodelget(uuidRecord).then(function(this: any, responseQuaternary?: any) {
        componentInstanceQuaternary.GetDisplayPage(responseQuaternary.data.data.configUid);
        componentInstanceQuaternary.messageShowLoad = false;
        componentInstanceQuaternary.modbusConnectType = responseQuaternary.data.data.CJT188ConnectType;
        setTimeout(function(this: any) {
          componentInstanceQuaternary.form.setFieldsValue({
            name: responseQuaternary.data.data.name,
            dec: responseQuaternary.data.data.dec,
            timeout: String(responseQuaternary.data.data.CJT188Timeout == null ? "" : responseQuaternary.data.data.CJT188Timeout),
            DataFormat: responseQuaternary.data.data.CJT188DataFormat,
            configurationModel: responseQuaternary.data.data.configUid,
            configurationPageUUID: responseQuaternary.data.data.PageUUID,
            modbusConnectType: responseQuaternary.data.data.CJT188ConnectType
          });
          "Serial" == componentInstanceQuaternary.modbusConnectType ? componentInstanceQuaternary.form.setFieldsValue({
            ModbusType: responseQuaternary.data.data.CJT188ConnectMode,
            SerialPort: responseQuaternary.data.data.CJT188ConnectCOMName,
            SerialPortBaud: String(responseQuaternary.data.data.CJT188SerialBaud == null ? "" : responseQuaternary.data.data.CJT188SerialBaud),
            SerialPortDataBit: String(responseQuaternary.data.data.CJT188SerialBits == null ? "" : responseQuaternary.data.data.CJT188SerialBits),
            SerialPortVerifyBit: responseQuaternary.data.data.CJT188SerialParity,
            SerialPortStopBit: responseQuaternary.data.data.CJT188SerialStopBits,
            SerialPortFlow: responseQuaternary.data.data.CJT188SerialFlow
          }) : componentInstanceQuaternary.form.setFieldsValue({
            IpAddress: responseQuaternary.data.data.CJT188TCPClientIpaddress,
            Port: String(responseQuaternary.data.data.port == null ? "" : responseQuaternary.data.data.port),
            ModbusType: responseQuaternary.data.data.CJT188ConnectMode
          });
        }, 300);
      });
    },
    onSubmit: function(this: any, event?: any) {
      var componentInstanceQuinary = this;
      event.preventDefault();
      var componentInstanceSenary = this;
      this.form.validateFields(function(this: any, currentValue?: any) {
        if (!currentValue) {
          componentInstanceQuinary.messageShowLoad = true;
          var uuidRecordSecondary: Record<string, any> = {
            uuid: componentInstanceQuinary.$route.params.uid,
            data: {
              name: componentInstanceQuinary.form.getFieldValue("name"),
              dec: componentInstanceQuinary.form.getFieldValue("dec"),
              type: 490,
              gatherNumber: 0,
              port: parseInt(componentInstanceQuinary.form.getFieldValue("Port")),
              CJT188Timeout: parseInt(componentInstanceQuinary.form.getFieldValue("timeout")),
              CJT188DataFormat: componentInstanceQuinary.form.getFieldValue("DataFormat"),
              configUid: componentInstanceQuinary.form.getFieldValue("configurationModel"),
              PageUUID: componentInstanceQuinary.form.getFieldValue("configurationPageUUID"),
              CJT188TCPClientIpaddress: componentInstanceQuinary.form.getFieldValue("IpAddress"),
              CJT188ConnectType: componentInstanceQuinary.form.getFieldValue("modbusConnectType"),
              CJT188ConnectMode: componentInstanceQuinary.form.getFieldValue("ModbusType"),
              CJT188ConnectCOMName: componentInstanceQuinary.form.getFieldValue("SerialPort"),
              CJT188SerialBaud: parseInt(componentInstanceQuinary.form.getFieldValue("SerialPortBaud")),
              CJT188SerialBits: parseInt(componentInstanceQuinary.form.getFieldValue("SerialPortDataBit")),
              CJT188SerialParity: componentInstanceQuinary.form.getFieldValue("SerialPortVerifyBit"),
              CJT188SerialStopBits: componentInstanceQuinary.form.getFieldValue("SerialPortStopBit"),
              CJT188SerialFlow: componentInstanceQuinary.form.getFieldValue("SerialPortFlow")
            }
          };
          modbusApi.modbusModelEdit(uuidRecordSecondary).then(function(this: any, responseQuinary?: any) {
            componentInstanceSenary.messageShowLoad = false;
            responseQuinary.data.code == 200 ? componentInstanceSenary.$message.success(componentInstanceSenary.$t("dataModel.editSuccess"), 3) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("dataModel.editFailed"), 3);
          }).catch(function(this: any) {
            componentInstanceSenary.messageShowLoad = false;
            componentInstanceSenary.$message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/CJT188Model");
    },
    handleSelectChange: function(this: any, fieldValue?: any) {
      this.modbusConnectType = fieldValue;
    }
  }
});
</script>
<style src="@/styles/views/protocol/Cjt188ModelDetail.css"></style>
