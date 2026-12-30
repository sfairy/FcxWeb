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
                    <a-button style="margin-left: 8px" @click="(event253) => (onBlackCLK())">
                      {{ $t("dataModel.back") }}</a-button>
                    </a-form-item>
                  </a-form>
                </a-card>
              </a-spin>
</template>

<script>import * as module_176 from "@/api/services/63c5.js";
import * as module_177 from "@/constants/modules/456a.js";
import * as module_179 from "@/utils/modules/2877.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_cff3 from "@/constants/modules/cff3.js";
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
      var vm189 = this;
      module_177.p({
        DisplayType: 1
      }).then(function (param191) {
        var record192 = {};
        if (null != param191.data.list) {
          for (var local193 = 0; local193 < param191.data.list.length; local193++) {
            record192.name = param191.data.list[local193].name;
            record192.description = param191.data.list[local193].description;
            record192.uuid = param191.data.list[local193].displayUid;
            vm189.configurationModel.push(record192);
            record192 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param197) {
      var record198 = {
          muid: param197
        },
        vm199 = this;
      module_177.q(record198).then(function (param203) {
        if (vm199.displayPageList = [], param203.data.code == 0) {
          var local204 = param203.data.layer;
          if (local204.length > 0) for (var local205 = 0; local205 < local204.length; local205++) {
            var record206 = {};
            record206.label = local204[local205].PageName;
            record206.value = local204[local205].PageId;
            record206.pageType = local204[local205].PageType;
            record206.pageModelUuid = local204[local205].modelId;
            vm199.displayPageList.push(record206);
          }
        }
      });
    },
    onSubmit: function (param211) {
      var vm212 = this;
      param211.preventDefault();
      var vm213 = this;
      this.form.validateFields(function (param217) {
        if (!param217) {
          vm212.messageShowLoad = true;
          var record218 = {
            name: vm212.form.getFieldValue("name"),
            dec: vm212.form.getFieldValue("dec"),
            type: 490,
            gatherNumber: 0,
            port: parseInt(vm212.form.getFieldValue("Port")),
            CJT188Timeout: parseInt(vm212.form.getFieldValue("timeout")),
            CJT188DataFormat: vm212.form.getFieldValue("DataFormat"),
            configUid: vm212.form.getFieldValue("configurationModel"),
            PageUUID: vm212.form.getFieldValue("configurationPageUUID"),
            CJT188TCPClientIpaddress: vm212.form.getFieldValue("IpAddress"),
            CJT188ConnectType: vm212.form.getFieldValue("modbusConnectType"),
            CJT188ConnectMode: vm212.form.getFieldValue("ModbusType"),
            CJT188ConnectCOMName: vm212.form.getFieldValue("SerialPort"),
            CJT188SerialBaud: parseInt(vm212.form.getFieldValue("SerialPortBaud")),
            CJT188SerialBits: parseInt(vm212.form.getFieldValue("SerialPortDataBit")),
            CJT188SerialParity: vm212.form.getFieldValue("SerialPortVerifyBit"),
            CJT188SerialStopBits: vm212.form.getFieldValue("SerialPortStopBit"),
            CJT188SerialFlow: vm212.form.getFieldValue("SerialPortFlow")
          };
          module_176.c(record218).then(function (param221) {
            vm213.messageShowLoad = false;
            param221.data.code == 2002 && (vm213.$message.success(vm213.$t("dataModel.modelAddSuccess"), 3), vm213.$router.push("/DeviceModel/CJT188Model"));
          }).catch(function () {
            vm213.messageShowLoad = false;
            vm213.$message.error(vm213.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/CJT188Model");
    },
    getCommList: function () {
      var vm223 = this;
      vm223.messageShowLoad = true;
      this.$nextTick(function () {
        vm223.form.setFieldsValue({
          timeout: "1000",
          modbusConnectType: vm223.modbusConnectType,
          ModbusType: "RTU",
          DataFormat: "BigEndian",
          SerialPort: vm223.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
      });
      module_176.a().then(function (param225) {
        vm223.COMList = param225.data;
        vm223.form.setFieldsValue({
          modbusConnectType: vm223.modbusConnectType,
          ModbusType: "RTU",
          SerialPort: vm223.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
        vm223.messageShowLoad = false;
      });
    },
    handleSelectChange: function (param227) {
      this.modbusConnectType = param227;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-0fd68811.css"></style>
<style src="@/styles/chunks/chunk-147af5d8.css"></style>
