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
          <a-button style="margin-left: 8px" @click="(event187) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-card>
    </a-spin>
</template>

<script>import * as module_128 from "@/api/services/0e1f.js";
import * as module_129 from "@/constants/modules/456a.js";
import * as module_131 from "@/utils/modules/2877.js";
import * as __inline_0e1f from "@/api/services/0e1f.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_4fa7 from "@/constants/modules/4fa7.js";
export default {
  name: "HJ212ModelAdd",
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
      var vm141 = this;
      module_129.p({
        DisplayType: 1
      }).then(function (param143) {
        var record144 = {};
        if (null != param143.data.list) {
          for (var local145 = 0; local145 < param143.data.list.length; local145++) {
            record144.name = param143.data.list[local145].name;
            record144.description = param143.data.list[local145].description;
            record144.uuid = param143.data.list[local145].displayUid;
            vm141.configurationModel.push(record144);
            record144 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param149) {
      var record150 = {
          muid: param149
        },
        vm151 = this;
      module_129.q(record150).then(function (param155) {
        if (vm151.displayPageList = [], param155.data.code == 0) {
          var local156 = param155.data.layer;
          if (local156.length > 0) for (var local157 = 0; local157 < local156.length; local157++) {
            var record158 = {};
            record158.label = local156[local157].PageName;
            record158.value = local156[local157].PageId;
            record158.pageType = local156[local157].PageType;
            record158.pageModelUuid = local156[local157].modelId;
            vm151.displayPageList.push(record158);
          }
        }
      });
    },
    onSubmit: function (param163) {
      var vm164 = this;
      param163.preventDefault();
      var vm165 = this;
      this.form.validateFields(function (param169) {
        if (!param169) {
          vm164.messageShowLoad = true;
          var record170 = {
            name: vm164.form.getFieldValue("name"),
            dec: vm164.form.getFieldValue("dec"),
            configUid: vm164.form.getFieldValue("configurationModel"),
            PageUUID: vm164.form.getFieldValue("configurationPageUUID"),
            type: 470
          };
          module_128.a(record170).then(function (param173) {
            vm165.messageShowLoad = false;
            param173.data.code == 2002 && (vm165.$message.success(vm165.$t("dataModel.modelAddSuccess"), 3), vm165.$router.push("/DeviceModel/HJ212Model"));
          }).catch(function () {
            vm165.messageShowLoad = false;
            vm165.$message.error(vm165.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/HJ212Model");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-0282ea8e.css"></style>
<style src="@/styles/chunks/chunk-4a15451e.css"></style>
