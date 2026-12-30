<template>
<a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
  <a-card :body-style="{padding:&quot;24px 32px&quot;}" :bordered="false">
    <a-form :form="form" @submit="onSubmit">
      <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
      </a-alert>
      <a-form-item :label="$t(&quot;dataModel.modelName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modelName&quot;),whitespace:true}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t(&quot;dataModel.modelDec&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-textarea autocomplete="autocomplete" v-decorator="[&quot;dec&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modelDec&quot;),whitespace:true}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :label="$t(&quot;device.deviceConfigurationModelName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-decorator="[&quot;configurationModel&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationModelName&quot;)}]}]" @select="GetDisplayPage">
        </a-select>
      </a-form-item>
      <a-form-item :label="$t(&quot;device.deviceConfigurationPageName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-decorator="[&quot;configurationPageUUID&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationPageName&quot;)}]}]">
        </a-select>
      </a-form-item>
      <a-form-item :label="$t(&quot;dataModel.modbusModel.connection&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select autocomplete="autocomplete" v-decorator="[&quot;modbusConnectType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.connection&quot;),whitespace:true}]}]" @change="handleSelectChange">
          <a-select-option value="Serial">
            {{ $t("dataModel.modbusModel.SerialConnection") }}</a-select-option>
            <a-select-option value="TCPClient">
              {{ $t("dataModel.modbusModel.TCPClientConnection") }}</a-select-option>
              <a-select-option value="TCPServer">
                {{ $t("dataModel.modbusModel.TCPServerConnection") }}</a-select-option>
              </a-select>
            </a-form-item>
            <a-form-item :label="$t(&quot;dataModel.TimeOut&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
              <a-input v-decorator="[&quot;timeout&quot;,{rules:[{required:true,message:$t(&quot;dataModel.TimeOut&quot;),whitespace:true,initialValue:&quot;1000&quot;}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
              <span slot="label">
                {{ " "+$t("dataModel.DataFormat")+"\xA0 " }}
                <a-tooltip :title="$t(&quot;dataModel.DataFormatTips&quot;)">
                  <a-icon type="question-circle-o">
                  </a-icon>
                </a-tooltip>
              </span>
              <a-select autocomplete="autocomplete" v-decorator="[&quot;DataFormat&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DataFormat&quot;),whitespace:true}]}]">
                <a-select-option value="BigEndian">
                  {{ $t("dataModel.DataFormatBigEndian") }}</a-select-option>
                  <a-select-option value="LittleEndian">
                    {{ $t("dataModel.DataFormatLittleEndian") }}</a-select-option>
                  </a-select>
                </a-form-item>
                <template v-if="&quot;Serial&quot;==modbusConnectType">
                  <div>
                    <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialConnection&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="[&quot;SerialPort&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialConnection&quot;),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialBaud&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="[&quot;SerialPortBaud&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialBaud&quot;),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialPortDataBit&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="[&quot;SerialPortDataBit&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialPortDataBit&quot;),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialPortVerifyBit&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="[&quot;SerialPortVerifyBit&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialPortVerifyBit&quot;),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialPortStopBit&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="[&quot;SerialPortStopBit&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialPortStopBit&quot;),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialPortFlow&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="[&quot;SerialPortFlow&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialPortFlow&quot;),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
                  </div>
                </template>
                <template v-else>
                </template>
                <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
                  <a-button type="primary" htmlType="submit">
                    {{ $t("dataModel.add") }}</a-button>
                    <a-button style="margin-left: 8px" @click="(event87) => (onBlackCLK())">
                      {{ $t("dataModel.back") }}</a-button>
                    </a-form-item>
                  </a-form>
                </a-card>
              </a-spin>
</template>

<script>import * as module_10 from "@/api/services/63c5.js";
import * as module_11 from "@/constants/modules/456a.js";
import * as module_13 from "@/utils/modules/2877.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_0123 from "@/constants/modules/0123.js";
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
      value: 1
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
      var vm23 = this;
      module_11.p({
        DisplayType: 1
      }).then(function (param25) {
        var record26 = {};
        if (null != param25.data.list) {
          for (var local27 = 0; local27 < param25.data.list.length; local27++) {
            record26.name = param25.data.list[local27].name;
            record26.description = param25.data.list[local27].description;
            record26.uuid = param25.data.list[local27].displayUid;
            vm23.configurationModel.push(record26);
            record26 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param31) {
      var record32 = {
          muid: param31
        },
        vm33 = this;
      module_11.q(record32).then(function (param37) {
        if (vm33.displayPageList = [], param37.data.code == 0) {
          var local38 = param37.data.layer;
          if (local38.length > 0) for (var local39 = 0; local39 < local38.length; local39++) {
            var record40 = {};
            record40.label = local38[local39].PageName;
            record40.value = local38[local39].PageId;
            record40.pageType = local38[local39].PageType;
            record40.pageModelUuid = local38[local39].modelId;
            vm33.displayPageList.push(record40);
          }
        }
      });
    },
    onSubmit: function (param45) {
      var vm46 = this;
      param45.preventDefault();
      var vm47 = this;
      this.form.validateFields(function (param51) {
        if (!param51) {
          vm46.messageShowLoad = true;
          var record52 = {
            name: vm46.form.getFieldValue("name"),
            dec: vm46.form.getFieldValue("dec"),
            type: 30,
            gatherNumber: 0,
            port: parseInt(vm46.form.getFieldValue("Port")),
            DLT645Timeout: parseInt(vm46.form.getFieldValue("timeout")),
            DLT645DataFormat: vm46.form.getFieldValue("DataFormat"),
            configUid: vm46.form.getFieldValue("configurationModel"),
            PageUUID: vm46.form.getFieldValue("configurationPageUUID"),
            DLT645TCPClientIpaddress: vm46.form.getFieldValue("IpAddress"),
            DLT645ConnectType: vm46.form.getFieldValue("modbusConnectType"),
            DLT645ConnectMode: vm46.form.getFieldValue("ModbusType"),
            DLT645ConnectCOMName: vm46.form.getFieldValue("SerialPort"),
            DLT645SerialBaud: parseInt(vm46.form.getFieldValue("SerialPortBaud")),
            DLT645SerialBits: parseInt(vm46.form.getFieldValue("SerialPortDataBit")),
            DLT645SerialParity: vm46.form.getFieldValue("SerialPortVerifyBit"),
            DLT645SerialStopBits: vm46.form.getFieldValue("SerialPortStopBit"),
            DLT645SerialFlow: vm46.form.getFieldValue("SerialPortFlow")
          };
          module_10.c(record52).then(function (param55) {
            vm47.messageShowLoad = false;
            param55.data.code == 2002 && (vm47.$message.success(vm47.$t("dataModel.modelAddSuccess"), 3), vm47.$router.push("/DeviceModel/DLT645Model"));
          }).catch(function () {
            vm47.messageShowLoad = false;
            vm47.$message.error(vm47.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/DLT645Model");
    },
    getCommList: function () {
      var vm57 = this;
      vm57.messageShowLoad = true;
      this.$nextTick(function () {
        vm57.form.setFieldsValue({
          timeout: "1000",
          modbusConnectType: vm57.modbusConnectType,
          ModbusType: "RTU",
          DataFormat: "BigEndian",
          SerialPort: vm57.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
      });
      module_10.a().then(function (param59) {
        vm57.COMList = param59.data;
        vm57.form.setFieldsValue({
          modbusConnectType: vm57.modbusConnectType,
          ModbusType: "RTU",
          SerialPort: vm57.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
        vm57.messageShowLoad = false;
      });
    },
    handleSelectChange: function (param61) {
      this.modbusConnectType = param61;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-a077461a.css"></style>
<style src="@/styles/chunks/chunk-39bd376d.css"></style>
