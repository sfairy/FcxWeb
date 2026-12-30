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
                    <a-form-item :label="$t(&quot;dataModel.modbusModel.ModbusType&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-decorator="[&quot;ModbusType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.ModbusType&quot;),whitespace:true}]}]">
                      </a-select>
                    </a-form-item>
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
                  <template v-if="&quot;TCPClient&quot;==modbusConnectType">
                    <div>
                      <a-form-item :label="$t(&quot;dataModel.modbusModel.ModbusType&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                        <a-select v-decorator="[&quot;ModbusType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.ModbusType&quot;),whitespace:true}]}]">
                        </a-select>
                      </a-form-item>
                    </div>
                  </template>
                  <template v-else>
                    <template v-if="&quot;TCPServer&quot;==modbusConnectType">
                      <div>
                        <a-form-item :label="$t(&quot;dataModel.modbusModel.ModbusType&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                          <a-select v-decorator="[&quot;ModbusType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.ModbusType&quot;),whitespace:true}]}]">
                            <template v-for="event251 in ModbusTCPMode">
                              <template v-if="&quot;TCP/IP&quot;!=event251">
                                <a-select-option :key="event251" :value="event251">
                                  {{ " "+event251+" " }}</a-select-option>
                                </template>
                                <template v-else>
                                </template>
                              </template>
                            </a-select>
                          </a-form-item>
                        </div>
                      </template>
                      <template v-else>
                      </template>
                    </template>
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

<script>import * as module_170 from "@/api/services/63c5.js";
import * as module_171 from "@/constants/modules/456a.js";
import * as module_173 from "@/utils/modules/2877.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_d998 from "@/constants/modules/d998.js";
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
      var vm183 = this;
      module_171.p({
        DisplayType: 1
      }).then(function (param185) {
        var record186 = {};
        if (null != param185.data.list) {
          for (var local187 = 0; local187 < param185.data.list.length; local187++) {
            record186.name = param185.data.list[local187].name;
            record186.description = param185.data.list[local187].description;
            record186.uuid = param185.data.list[local187].displayUid;
            vm183.configurationModel.push(record186);
            record186 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param191) {
      var record192 = {
          muid: param191
        },
        vm193 = this;
      module_171.q(record192).then(function (param197) {
        if (vm193.displayPageList = [], param197.data.code == 0) {
          var local198 = param197.data.layer;
          if (local198.length > 0) for (var local199 = 0; local199 < local198.length; local199++) {
            var record200 = {};
            record200.label = local198[local199].PageName;
            record200.value = local198[local199].PageId;
            record200.pageType = local198[local199].PageType;
            record200.pageModelUuid = local198[local199].modelId;
            vm193.displayPageList.push(record200);
          }
        }
      });
    },
    onSubmit: function (param205) {
      var vm206 = this;
      param205.preventDefault();
      var vm207 = this;
      this.form.validateFields(function (param211) {
        if (!param211) {
          vm206.messageShowLoad = true;
          var record212 = {
            name: vm206.form.getFieldValue("name"),
            dec: vm206.form.getFieldValue("dec"),
            type: 2,
            gatherNumber: 0,
            port: parseInt(vm206.form.getFieldValue("Port")),
            timeout: parseInt(vm206.form.getFieldValue("timeout")),
            DataFormat: vm206.form.getFieldValue("DataFormat"),
            configUid: vm206.form.getFieldValue("configurationModel"),
            PageUUID: vm206.form.getFieldValue("configurationPageUUID"),
            modbusClientIpaddress: vm206.form.getFieldValue("IpAddress"),
            modbusConnectType: vm206.form.getFieldValue("modbusConnectType"),
            modbusConnectMode: vm206.form.getFieldValue("ModbusType"),
            modbusCom: vm206.form.getFieldValue("SerialPort"),
            serialBaud: parseInt(vm206.form.getFieldValue("SerialPortBaud")),
            serialBits: parseInt(vm206.form.getFieldValue("SerialPortDataBit")),
            serialParity: vm206.form.getFieldValue("SerialPortVerifyBit"),
            serialStopBits: vm206.form.getFieldValue("SerialPortStopBit"),
            serialFlow: vm206.form.getFieldValue("SerialPortFlow")
          };
          module_170.c(record212).then(function (param215) {
            vm207.messageShowLoad = false;
            param215.data.code == 2002 && (vm207.$message.success(vm207.$t("dataModel.modelAddSuccess"), 3), vm207.$router.push("/DeviceModel/ModbusModel"));
          }).catch(function () {
            vm207.messageShowLoad = false;
            vm207.$message.error(vm207.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/ModbusModel");
    },
    getCommList: function () {
      var vm217 = this;
      vm217.messageShowLoad = true;
      this.$nextTick(function () {
        vm217.form.setFieldsValue({
          timeout: "1000",
          modbusConnectType: vm217.modbusConnectType,
          ModbusType: "RTU",
          DataFormat: "BigEndian",
          SerialPort: vm217.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
      });
      module_170.a().then(function (param219) {
        vm217.COMList = param219.data;
        vm217.form.setFieldsValue({
          modbusConnectType: vm217.modbusConnectType,
          ModbusType: "RTU",
          SerialPort: vm217.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
        vm217.messageShowLoad = false;
      });
    },
    handleSelectChange: function (param221) {
      this.modbusConnectType = param221;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-ecd906dc.css"></style>
<style src="@/styles/chunks/chunk-e7c80df0.css"></style>
