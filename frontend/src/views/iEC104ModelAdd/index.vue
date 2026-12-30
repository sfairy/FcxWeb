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
      <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
        <a-button type="primary" htmlType="submit">
          {{ $t("dataModel.add") }}</a-button>
          <a-button style="margin-left: 8px" @click="(event237) => (onBlackCLK())">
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
import * as __inline_e4d2 from "@/constants/modules/e4d2.js";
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
            type: 40,
            gatherNumber: 0,
            configUid: vm212.form.getFieldValue("configurationModel"),
            PageUUID: vm212.form.getFieldValue("configurationPageUUID")
          };
          module_176.c(record218).then(function (param221) {
            vm213.messageShowLoad = false;
            param221.data.code == 2002 && (vm213.$message.success(vm213.$t("dataModel.modelAddSuccess"), 3), vm213.$router.push("/DeviceModel/IEC104Model"));
          }).catch(function () {
            vm213.messageShowLoad = false;
            vm213.$message.error(vm213.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/IEC104Model");
    },
    handleSelectChange: function (param223) {
      this.modbusConnectType = param223;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-9688f356.css"></style>
<style src="@/styles/chunks/chunk-1a261b2e.css"></style>
