<template>
<a-card>
  <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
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
                            <template v-for="event93 in ModbusTCPMode">
                              <template v-if="&quot;TCP/IP&quot;!=event93">
                                <a-select-option :key="event93" :value="event93">
                                  {{ " "+event93+" " }}</a-select-option>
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
                      <a-button style="margin-left: 8px" @click="(event95) => (onBlackCLK())">
                        {{ $t("dataModel.back") }}</a-button>
                      </a-form-item>
                    </a-form>
                  </a-spin>
                </a-card>
</template>

<script>import * as module_4 from "@/api/services/52ae.js";
import * as module_5 from "@/api/services/63c5.js";
import * as module_6 from "@/constants/modules/456a.js";
import * as module_8 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_6815 from "@/constants/modules/6815.js";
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
      var vm19 = this;
      module_6.p({
        DisplayType: 1
      }).then(function (param21) {
        var record22 = {};
        if (null != param21.data.list) {
          for (var local23 = 0; local23 < param21.data.list.length; local23++) {
            record22.name = param21.data.list[local23].name;
            record22.description = param21.data.list[local23].description;
            record22.uuid = param21.data.list[local23].displayUid;
            vm19.configurationModel.push(record22);
            record22 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param27) {
      var record28 = {
          muid: param27
        },
        vm29 = this;
      module_6.q(record28).then(function (param33) {
        if (vm29.displayPageList = [], param33.data.code == 0) {
          var local34 = param33.data.layer;
          if (!Array.isArray(local34)) local34 = [];
          if (local34.length > 0) for (var local35 = 0; local35 < local34.length; local35++) {
            var record36 = {};
            record36.label = local34[local35].PageName;
            record36.value = local34[local35].PageId;
            record36.pageType = local34[local35].PageType;
            record36.pageModelUuid = local34[local35].modelId;
            vm29.displayPageList.push(record36);
          }
        }
      });
    },
    getCommList: function () {
      var vm41 = this;
      module_5.a().then(function (param43) {
        vm41.COMList = param43.data;
        vm41.getSingleModelDetail();
      });
    },
    getSingleModelDetail: function () {
      var vm45 = this,
        record46 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_4.c(record46).then(function (param49) {
        vm45.GetDisplayPage(param49.data.data.configUid);
        vm45.messageShowLoad = false;
        vm45.modbusConnectType = param49.data.data.modbusConnectType;
        setTimeout(function () {
          vm45.form.setFieldsValue({
            name: param49.data.data.name,
            dec: param49.data.data.dec,
            timeout: String(param49.data.data.timeout == null ? "" : param49.data.data.timeout),
            DataFormat: param49.data.data.DataFormat,
            configurationModel: param49.data.data.configUid,
            configurationPageUUID: param49.data.data.PageUUID,
            modbusConnectType: param49.data.data.modbusConnectType
          });
          "Serial" == vm45.modbusConnectType ? vm45.form.setFieldsValue({
            ModbusType: param49.data.data.modbusConnectMode,
            SerialPort: param49.data.data.modbusCom,
            SerialPortBaud: String(param49.data.data.serialBaud == null ? "" : param49.data.data.serialBaud),
            SerialPortDataBit: String(param49.data.data.serialBits == null ? "" : param49.data.data.serialBits),
            SerialPortVerifyBit: param49.data.data.serialParity,
            SerialPortStopBit: param49.data.data.serialStopBits,
            SerialPortFlow: param49.data.data.serialFlow
          }) : vm45.form.setFieldsValue({
            IpAddress: param49.data.data.modbusClientIpaddress,
            Port: String(param49.data.data.port == null ? "" : param49.data.data.port),
            ModbusType: param49.data.data.modbusConnectMode
          });
        }, 300);
      });
    },
    onSubmit: function (param51) {
      var vm52 = this;
      param51.preventDefault();
      var vm53 = this;
      this.form.validateFields(function (param57) {
        if (!param57) {
          vm52.messageShowLoad = true;
          var record58 = {
            uuid: vm52.$route.params.uid,
            data: {
              name: vm52.form.getFieldValue("name"),
              dec: vm52.form.getFieldValue("dec"),
              type: 2,
              gatherNumber: 0,
              port: parseInt(vm52.form.getFieldValue("Port")),
              timeout: parseInt(vm52.form.getFieldValue("timeout")),
              DataFormat: vm52.form.getFieldValue("DataFormat"),
              configUid: vm52.form.getFieldValue("configurationModel"),
              PageUUID: vm52.form.getFieldValue("configurationPageUUID"),
              modbusClientIpaddress: vm52.form.getFieldValue("IpAddress"),
              modbusConnectType: vm52.form.getFieldValue("modbusConnectType"),
              modbusConnectMode: vm52.form.getFieldValue("ModbusType"),
              modbusCom: vm52.form.getFieldValue("SerialPort"),
              serialBaud: parseInt(vm52.form.getFieldValue("SerialPortBaud")),
              serialBits: parseInt(vm52.form.getFieldValue("SerialPortDataBit")),
              serialParity: vm52.form.getFieldValue("SerialPortVerifyBit"),
              serialStopBits: vm52.form.getFieldValue("SerialPortStopBit"),
              serialFlow: vm52.form.getFieldValue("SerialPortFlow")
            }
          };
          module_5.e(record58).then(function (param61) {
            vm53.messageShowLoad = false;
            param61.data.code == 200 ? vm53.$message.success(vm53.$t("dataModel.editSuccess"), 3) : vm53.$message.error(vm53.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm53.messageShowLoad = false;
            vm53.$message.error(vm53.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/ModbusModel");
    },
    handleSelectChange: function (param63) {
      this.modbusConnectType = param63;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-d230a7cc.css"></style>
