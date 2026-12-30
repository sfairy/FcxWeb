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
          <a-button style="margin-left: 8px" @click="(event69) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-card>
    </a-spin>
</template>

<script>import * as module_10 from "@/api/services/95ad.js";
import * as module_11 from "@/constants/modules/456a.js";
import * as module_13 from "@/utils/modules/2877.js";
import * as __inline_95ad from "@/api/services/95ad.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_6513 from "@/constants/modules/6513.js";
export default {
  name: "IEC61850ModelAdd",
  data: function () {
    return {
      error: "",
      COMList: [],
      CertificatePrivateKey: "",
      CertificatePath: "",
      OPCUAConnectType: 1,
      SecurityModes: 1,
      SecurityPolicy: 1,
      Authentication: 1,
      configurationModel: [],
      displayPageList: [],
      messageShowLoad: false,
      form: this.$form.createForm(this),
      version: 1,
      value: 1
    };
  },
  mounted: function () {
    this.getConfigurationModel();
    this.$nextTick(function () {
      this.form.setFieldsValue({
        gatherNumber: "30",
        opcuaConnectType: "1",
        SecurityPolicy: "1",
        SecurityModes: "1",
        Authentication: "1"
      });
    });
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
            configUid: vm46.form.getFieldValue("configurationModel"),
            PageUUID: vm46.form.getFieldValue("configurationPageUUID"),
            type: 350
          };
          module_10.a(record52).then(function (param55) {
            vm47.messageShowLoad = false;
            param55.data.code == 2002 && (vm47.$message.success(vm47.$t("dataModel.modelAddSuccess"), 3), vm47.$router.push("/DeviceModel/IEC61850Model"));
          }).catch(function () {
            vm47.messageShowLoad = false;
            vm47.$message.error(vm47.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/IEC61850Model");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-564ed563.css"></style>
<style src="@/styles/chunks/chunk-66e92962.css"></style>
