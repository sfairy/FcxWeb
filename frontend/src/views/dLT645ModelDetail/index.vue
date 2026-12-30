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
                    <a-button style="margin-left: 8px" @click="(event95) => (onBlackCLK())">
                      {{ $t("dataModel.back") }}</a-button>
                    </a-form-item>
                  </a-form>
                </a-spin>
              </a-card>
</template>

<script>import * as module_10 from "@/api/services/52ae.js";
import * as module_11 from "@/api/services/63c5.js";
import * as module_12 from "@/constants/modules/456a.js";
import * as module_14 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_0bed from "@/constants/modules/0bed.js";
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
      var vm25 = this;
      module_12.p({
        DisplayType: 1
      }).then(function (param27) {
        var record28 = {};
        if (null != param27.data.list) {
          for (var local29 = 0; local29 < param27.data.list.length; local29++) {
            record28.name = param27.data.list[local29].name;
            record28.description = param27.data.list[local29].description;
            record28.uuid = param27.data.list[local29].displayUid;
            vm25.configurationModel.push(record28);
            record28 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param33) {
      var record34 = {
          muid: param33
        },
        vm35 = this;
      module_12.q(record34).then(function (param39) {
        if (vm35.displayPageList = [], param39.data.code == 0) {
          var local40 = param39.data.layer;
          if (!Array.isArray(local40)) local40 = [];
          if (local40.length > 0) for (var local41 = 0; local41 < local40.length; local41++) {
            var record42 = {};
            record42.label = local40[local41].PageName;
            record42.value = local40[local41].PageId;
            record42.pageType = local40[local41].PageType;
            record42.pageModelUuid = local40[local41].modelId;
            vm35.displayPageList.push(record42);
          }
        }
      });
    },
    getCommList: function () {
      var vm47 = this;
      module_11.a().then(function (param49) {
        vm47.COMList = param49.data;
        vm47.getSingleModelDetail();
      });
    },
    getSingleModelDetail: function () {
      var vm51 = this,
        record52 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_10.c(record52).then(function (param55) {
        vm51.GetDisplayPage(param55.data.data.configUid);
        vm51.messageShowLoad = false;
        vm51.modbusConnectType = param55.data.data.DLT645ConnectType;
        setTimeout(function () {
          vm51.form.setFieldsValue({
            name: param55.data.data.name,
            dec: param55.data.data.dec,
            timeout: String(param55.data.data.DLT645Timeout == null ? "" : param55.data.data.DLT645Timeout),
            DataFormat: param55.data.data.DLT645DataFormat,
            configurationModel: param55.data.data.configUid,
            configurationPageUUID: param55.data.data.PageUUID,
            modbusConnectType: param55.data.data.DLT645ConnectType
          });
          "Serial" == vm51.modbusConnectType ? vm51.form.setFieldsValue({
            ModbusType: param55.data.data.DLT645ConnectMode,
            SerialPort: param55.data.data.DLT645ConnectCOMName,
            SerialPortBaud: String(param55.data.data.DLT645SerialBaud == null ? "" : param55.data.data.DLT645SerialBaud),
            SerialPortDataBit: String(param55.data.data.DLT645SerialBits == null ? "" : param55.data.data.DLT645SerialBits),
            SerialPortVerifyBit: param55.data.data.DLT645SerialParity,
            SerialPortStopBit: param55.data.data.DLT645SerialStopBits,
            SerialPortFlow: param55.data.data.DLT645SerialFlow
          }) : vm51.form.setFieldsValue({
            IpAddress: param55.data.data.DLT645TCPClientIpaddress,
            Port: String(param55.data.data.port == null ? "" : param55.data.data.port),
            ModbusType: param55.data.data.DLT645ConnectMode
          });
        }, 300);
      });
    },
    onSubmit: function (param57) {
      var vm58 = this;
      param57.preventDefault();
      var vm59 = this;
      this.form.validateFields(function (param63) {
        if (!param63) {
          vm58.messageShowLoad = true;
          var record64 = {
            uuid: vm58.$route.params.uid,
            data: {
              name: vm58.form.getFieldValue("name"),
              dec: vm58.form.getFieldValue("dec"),
              type: 30,
              gatherNumber: 0,
              port: parseInt(vm58.form.getFieldValue("Port")),
              DLT645Timeout: parseInt(vm58.form.getFieldValue("timeout")),
              DLT645DataFormat: vm58.form.getFieldValue("DataFormat"),
              configUid: vm58.form.getFieldValue("configurationModel"),
              PageUUID: vm58.form.getFieldValue("configurationPageUUID"),
              DLT645TCPClientIpaddress: vm58.form.getFieldValue("IpAddress"),
              DLT645ConnectType: vm58.form.getFieldValue("modbusConnectType"),
              DLT645ConnectMode: vm58.form.getFieldValue("ModbusType"),
              DLT645ConnectCOMName: vm58.form.getFieldValue("SerialPort"),
              DLT645SerialBaud: parseInt(vm58.form.getFieldValue("SerialPortBaud")),
              DLT645SerialBits: parseInt(vm58.form.getFieldValue("SerialPortDataBit")),
              DLT645SerialParity: vm58.form.getFieldValue("SerialPortVerifyBit"),
              DLT645SerialStopBits: vm58.form.getFieldValue("SerialPortStopBit"),
              DLT645SerialFlow: vm58.form.getFieldValue("SerialPortFlow")
            }
          };
          module_11.e(record64).then(function (param67) {
            vm59.messageShowLoad = false;
            param67.data.code == 200 ? vm59.$message.success(vm59.$t("dataModel.editSuccess"), 3) : vm59.$message.error(vm59.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm59.messageShowLoad = false;
            vm59.$message.error(vm59.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/DLT645Model");
    },
    handleSelectChange: function (param69) {
      this.modbusConnectType = param69;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-a7235d20.css"></style>
