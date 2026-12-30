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
      <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
        <a-button type="primary" htmlType="submit">
          {{ $t("dataModel.add") }}</a-button>
          <a-button style="margin-left: 8px" @click="(event385) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-spin>
    </a-card>
</template>

<script>import * as module_316 from "@/api/services/52ae.js";
import * as module_317 from "@/api/services/63c5.js";
import * as module_318 from "@/constants/modules/456a.js";
import * as module_320 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_ad66 from "@/constants/modules/ad66.js";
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
    this.getSingleModelDetail();
  },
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
      var vm331 = this;
      module_318.p({
        DisplayType: 1
      }).then(function (param333) {
        var record334 = {};
        if (null != param333.data.list) {
          for (var local335 = 0; local335 < param333.data.list.length; local335++) {
            record334.name = param333.data.list[local335].name;
            record334.description = param333.data.list[local335].description;
            record334.uuid = param333.data.list[local335].displayUid;
            vm331.configurationModel.push(record334);
            record334 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param339) {
      var record340 = {
          muid: param339
        },
        vm341 = this;
      module_318.q(record340).then(function (param345) {
        if (vm341.displayPageList = [], param345.data.code == 0) {
          var local346 = param345.data.layer;
          if (!Array.isArray(local346)) local346 = [];
          if (local346.length > 0) for (var local347 = 0; local347 < local346.length; local347++) {
            var record348 = {};
            record348.label = local346[local347].PageName;
            record348.value = local346[local347].PageId;
            record348.pageType = local346[local347].PageType;
            record348.pageModelUuid = local346[local347].modelId;
            vm341.displayPageList.push(record348);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var vm353 = this,
        record354 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_316.c(record354).then(function (param357) {
        vm353.GetDisplayPage(param357.data.data.configUid);
        vm353.messageShowLoad = false;
        setTimeout(function () {
          vm353.form.setFieldsValue({
            name: param357.data.data.name,
            dec: param357.data.data.dec,
            timeout: String(param357.data.data.DLT645Timeout == null ? "" : param357.data.data.DLT645Timeout),
            configurationModel: param357.data.data.configUid,
            configurationPageUUID: param357.data.data.PageUUID
          });
        }, 300);
      });
    },
    onSubmit: function (param359) {
      var vm360 = this;
      param359.preventDefault();
      var vm361 = this;
      this.form.validateFields(function (param365) {
        if (!param365) {
          vm360.messageShowLoad = true;
          var record366 = {
            uuid: vm360.$route.params.uid,
            data: {
              name: vm360.form.getFieldValue("name"),
              dec: vm360.form.getFieldValue("dec"),
              type: 40,
              gatherNumber: 0,
              configUid: vm360.form.getFieldValue("configurationModel"),
              PageUUID: vm360.form.getFieldValue("configurationPageUUID")
            }
          };
          module_317.e(record366).then(function (param369) {
            vm361.messageShowLoad = false;
            param369.data.code == 200 ? vm361.$message.success(vm361.$t("dataModel.editSuccess"), 3) : vm361.$message.error(vm361.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm361.messageShowLoad = false;
            vm361.$message.error(vm361.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/IEC104Model");
    },
    handleSelectChange: function (param371) {
      this.modbusConnectType = param371;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-8d2a6c4c.css"></style>
