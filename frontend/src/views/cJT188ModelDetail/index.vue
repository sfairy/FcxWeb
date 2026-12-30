<template>
<a-card>
  <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
    <a-form :form="form" @submit="onSubmit">
      <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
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
        </a-select>
      </a-form-item>
      <a-form-item :label="$t('device.deviceConfigurationPageName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
        </a-select>
      </a-form-item>
      <a-form-item :label="$t('dataModel.modbusModel.connection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select autocomplete="autocomplete" v-decorator="['modbusConnectType',{rules:[{required:true,message:$t('dataModel.modbusModel.connection'),whitespace:true}]}]" @change="handleSelectChange">
          <a-select-option value="Serial">
            {{ $t("dataModel.modbusModel.SerialConnection") }}</a-select-option>
            <a-select-option value="TCPClient">
              {{ $t("dataModel.modbusModel.TCPClientConnection") }}</a-select-option>
              <a-select-option value="TCPServer">
                {{ $t("dataModel.modbusModel.TCPServerConnection") }}</a-select-option>
              </a-select>
            </a-form-item>
            <a-form-item :label="$t('dataModel.TimeOut')" :labelCol="{span:7}" :wrapperCol="{span:10}">
              <a-input v-decorator="['timeout',{rules:[{required:true,message:$t('dataModel.TimeOut'),whitespace:true,initialValue:'1000'}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
              <span slot="label">
                {{ " "+$t("dataModel.DataFormat")+"\xA0 " }}
                <a-tooltip :title="$t('dataModel.DataFormatTips')">
                  <a-icon type="question-circle-o">
                  </a-icon>
                </a-tooltip>
              </span>
              <a-select autocomplete="autocomplete" v-decorator="['DataFormat',{rules:[{required:true,message:$t('dataModel.DataFormat'),whitespace:true}]}]">
                <a-select-option value="BigEndian">
                  {{ $t("dataModel.DataFormatBigEndian") }}</a-select-option>
                  <a-select-option value="LittleEndian">
                    {{ $t("dataModel.DataFormatLittleEndian") }}</a-select-option>
                  </a-select>
                </a-form-item>
                <template v-if="'Serial'==modbusConnectType">
                  <div>
                    <a-form-item :label="$t('dataModel.modbusModel.SerialConnection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="['SerialPort',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialConnection'),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.modbusModel.SerialBaud')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="['SerialPortBaud',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialBaud'),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.modbusModel.SerialPortDataBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="['SerialPortDataBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortDataBit'),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.modbusModel.SerialPortVerifyBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="['SerialPortVerifyBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortVerifyBit'),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.modbusModel.SerialPortStopBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="['SerialPortStopBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortStopBit'),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.modbusModel.SerialPortFlow')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="['SerialPortFlow',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortFlow'),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                  </div>
                </template>
                <template v-else>
                </template>
                <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
                  <a-button type="primary" htmlType="submit">
                    {{ $t("dataModel.add") }}</a-button>
                    <a-button style="margin-left: 8px" @click="(event235) => (onBlackCLK())">
                      {{ $t("dataModel.back") }}</a-button>
                    </a-form-item>
                  </a-form>
                </a-spin>
              </a-card>
</template>

<script>import * as module_150 from "@/api/services/52ae.js";
import * as module_151 from "@/api/services/63c5.js";
import * as module_152 from "@/constants/modules/456a.js";
import * as module_154 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_5cefe from "@/constants/modules/5cefe.js";
export default {
  name: "ModbusModelImport",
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
      form: this.$form.createForm(this)
    };
  },
  activated: function () {
    this.getCommList();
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
      var vm165 = this;
      module_152.p({
        DisplayType: 1
      }).then(function (param167) {
        var record168 = {};
        if (null != param167.data.list) {
          for (var local169 = 0; local169 < param167.data.list.length; local169++) {
            record168.name = param167.data.list[local169].name;
            record168.description = param167.data.list[local169].description;
            record168.uuid = param167.data.list[local169].displayUid;
            vm165.configurationModel.push(record168);
            record168 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param173) {
      var record174 = {
          muid: param173
        },
        vm175 = this;
      module_152.q(record174).then(function (param179) {
        if (vm175.displayPageList = [], param179.data.code == 0) {
          var local180 = param179.data.layer;
          if (!Array.isArray(local180)) local180 = [];
          if (local180.length > 0) for (var local181 = 0; local181 < local180.length; local181++) {
            var record182 = {};
            record182.label = local180[local181].PageName;
            record182.value = local180[local181].PageId;
            record182.pageType = local180[local181].PageType;
            record182.pageModelUuid = local180[local181].modelId;
            vm175.displayPageList.push(record182);
          }
        }
      });
    },
    getCommList: function () {
      var vm187 = this;
      module_151.a().then(function (param189) {
        vm187.COMList = param189.data;
        vm187.getSingleModelDetail();
      });
    },
    getSingleModelDetail: function () {
      var vm191 = this,
        record192 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_150.c(record192).then(function (param195) {
        vm191.GetDisplayPage(param195.data.data.configUid);
        vm191.messageShowLoad = false;
        vm191.modbusConnectType = param195.data.data.CJT188ConnectType;
        setTimeout(function () {
          vm191.form.setFieldsValue({
            name: param195.data.data.name,
            dec: param195.data.data.dec,
            timeout: String(param195.data.data.CJT188Timeout == null ? "" : param195.data.data.CJT188Timeout),
            DataFormat: param195.data.data.CJT188DataFormat,
            configurationModel: param195.data.data.configUid,
            configurationPageUUID: param195.data.data.PageUUID,
            modbusConnectType: param195.data.data.CJT188ConnectType
          });
          "Serial" == vm191.modbusConnectType ? vm191.form.setFieldsValue({
            ModbusType: param195.data.data.CJT188ConnectMode,
            SerialPort: param195.data.data.CJT188ConnectCOMName,
            SerialPortBaud: String(param195.data.data.CJT188SerialBaud == null ? "" : param195.data.data.CJT188SerialBaud),
            SerialPortDataBit: String(param195.data.data.CJT188SerialBits == null ? "" : param195.data.data.CJT188SerialBits),
            SerialPortVerifyBit: param195.data.data.CJT188SerialParity,
            SerialPortStopBit: param195.data.data.CJT188SerialStopBits,
            SerialPortFlow: param195.data.data.CJT188SerialFlow
          }) : vm191.form.setFieldsValue({
            IpAddress: param195.data.data.CJT188TCPClientIpaddress,
            Port: String(param195.data.data.port == null ? "" : param195.data.data.port),
            ModbusType: param195.data.data.CJT188ConnectMode
          });
        }, 300);
      });
    },
    onSubmit: function (param197) {
      var vm198 = this;
      param197.preventDefault();
      var vm199 = this;
      this.form.validateFields(function (param203) {
        if (!param203) {
          vm198.messageShowLoad = true;
          var record204 = {
            uuid: vm198.$route.params.uid,
            data: {
              name: vm198.form.getFieldValue("name"),
              dec: vm198.form.getFieldValue("dec"),
              type: 490,
              gatherNumber: 0,
              port: parseInt(vm198.form.getFieldValue("Port")),
              CJT188Timeout: parseInt(vm198.form.getFieldValue("timeout")),
              CJT188DataFormat: vm198.form.getFieldValue("DataFormat"),
              configUid: vm198.form.getFieldValue("configurationModel"),
              PageUUID: vm198.form.getFieldValue("configurationPageUUID"),
              CJT188TCPClientIpaddress: vm198.form.getFieldValue("IpAddress"),
              CJT188ConnectType: vm198.form.getFieldValue("modbusConnectType"),
              CJT188ConnectMode: vm198.form.getFieldValue("ModbusType"),
              CJT188ConnectCOMName: vm198.form.getFieldValue("SerialPort"),
              CJT188SerialBaud: parseInt(vm198.form.getFieldValue("SerialPortBaud")),
              CJT188SerialBits: parseInt(vm198.form.getFieldValue("SerialPortDataBit")),
              CJT188SerialParity: vm198.form.getFieldValue("SerialPortVerifyBit"),
              CJT188SerialStopBits: vm198.form.getFieldValue("SerialPortStopBit"),
              CJT188SerialFlow: vm198.form.getFieldValue("SerialPortFlow")
            }
          };
          module_151.e(record204).then(function (param207) {
            vm199.messageShowLoad = false;
            param207.data.code == 200 ? vm199.$message.success(vm199.$t("dataModel.editSuccess"), 3) : vm199.$message.error(vm199.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm199.messageShowLoad = false;
            vm199.$message.error(vm199.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/CJT188Model");
    },
    handleSelectChange: function (param209) {
      this.modbusConnectType = param209;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-16a6cfa0.css"></style>
