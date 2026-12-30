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
          <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
            <a-button type="primary" htmlType="submit">
              {{ $t("dataModel.add") }}</a-button>
              <a-button style="margin-left: 8px" @click="(event397) => (onBlackCLK())">
                {{ $t("dataModel.back") }}</a-button>
              </a-form-item>
            </a-form>
          </a-spin>
        </a-card>
</template>

<script>import * as module_328 from "@/api/services/52ae.js";
import * as module_329 from "@/constants/modules/456a.js";
import * as module_330 from "@/api/services/ff68.js";
import * as module_332 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_ff68 from "@/api/services/ff68.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_872c from "@/constants/modules/872c.js";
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
      var vm343 = this;
      module_329.p({
        DisplayType: 1
      }).then(function (param345) {
        var record346 = {};
        if (null != param345.data.list) {
          for (var local347 = 0; local347 < param345.data.list.length; local347++) {
            record346.name = param345.data.list[local347].name;
            record346.description = param345.data.list[local347].description;
            record346.uuid = param345.data.list[local347].displayUid;
            vm343.configurationModel.push(record346);
            record346 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param351) {
      var record352 = {
          muid: param351
        },
        vm353 = this;
      module_329.q(record352).then(function (param357) {
        if (vm353.displayPageList = [], param357.data.code == 0) {
          var local358 = param357.data.layer;
          if (!Array.isArray(local358)) local358 = [];
          if (local358.length > 0) for (var local359 = 0; local359 < local358.length; local359++) {
            var record360 = {};
            record360.label = local358[local359].PageName;
            record360.value = local358[local359].PageId;
            record360.pageType = local358[local359].PageType;
            record360.pageModelUuid = local358[local359].modelId;
            vm353.displayPageList.push(record360);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var vm365 = this,
        record366 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_328.c(record366).then(function (param369) {
        vm365.GetDisplayPage(param369.data.data.configUid);
        vm365.messageShowLoad = false;
        vm365.modbusConnectType = param369.data.data.modbusConnectType;
        setTimeout(function () {
          vm365.form.setFieldsValue({
            name: param369.data.data.name,
            dec: param369.data.data.dec,
            timeout: String(param369.data.data.timeout == null ? "" : param369.data.data.timeout),
            DataFormat: param369.data.data.DataFormat,
            configurationModel: param369.data.data.configUid,
            configurationPageUUID: param369.data.data.PageUUID,
            modbusConnectType: param369.data.data.modbusConnectType
          });
          "Serial" == vm365.modbusConnectType ? vm365.form.setFieldsValue({
            ModbusType: param369.data.data.modbusConnectMode,
            SerialPort: param369.data.data.modbusCom,
            SerialPortBaud: String(param369.data.data.serialBaud == null ? "" : param369.data.data.serialBaud),
            SerialPortDataBit: String(param369.data.data.serialBits == null ? "" : param369.data.data.serialBits),
            SerialPortVerifyBit: param369.data.data.serialParity,
            SerialPortStopBit: param369.data.data.serialStopBits,
            SerialPortFlow: param369.data.data.serialFlow
          }) : vm365.form.setFieldsValue({
            IpAddress: param369.data.data.modbusClientIpaddress,
            Port: String(param369.data.data.port == null ? "" : param369.data.data.port),
            ModbusType: param369.data.data.modbusConnectMode
          });
        }, 300);
      });
    },
    onSubmit: function (param371) {
      var vm372 = this;
      param371.preventDefault();
      var vm373 = this;
      this.form.validateFields(function (param377) {
        if (!param377) {
          vm372.messageShowLoad = true;
          var record378 = {
            uuid: vm372.$route.params.uid,
            data: {
              name: vm372.form.getFieldValue("name"),
              dec: vm372.form.getFieldValue("dec"),
              type: 15,
              DataFormat: vm372.form.getFieldValue("DataFormat"),
              configUid: vm372.form.getFieldValue("configurationModel"),
              PageUUID: vm372.form.getFieldValue("configurationPageUUID")
            }
          };
          module_330.g(record378).then(function (param381) {
            vm373.messageShowLoad = false;
            param381.data.code == 200 ? vm373.$message.success(vm373.$t("dataModel.editSuccess"), 3) : vm373.$message.error(vm373.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm373.messageShowLoad = false;
            vm373.$message.error(vm373.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SiemensS7Model");
    },
    handleSelectChange: function (param383) {
      this.modbusConnectType = param383;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-08618c7d.css"></style>
