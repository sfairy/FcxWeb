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
          <a-button style="margin-left: 8px" @click="(event75) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-card>
    </a-spin>
</template>

<script>import * as module_16 from "@/constants/modules/456a.js";
import * as module_17 from "@/api/services/a4cc.js";
import * as module_19 from "@/utils/modules/2877.js";
import * as __inline_a4cc from "@/api/services/a4cc.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_1d71 from "@/constants/modules/1d71.js";
export default {
  name: "BacnetModelAdd",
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
      var vm29 = this;
      module_16.p({
        DisplayType: 1
      }).then(function (param31) {
        var record32 = {};
        if (null != param31.data.list) {
          for (var local33 = 0; local33 < param31.data.list.length; local33++) {
            record32.name = param31.data.list[local33].name;
            record32.description = param31.data.list[local33].description;
            record32.uuid = param31.data.list[local33].displayUid;
            vm29.configurationModel.push(record32);
            record32 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param37) {
      var record38 = {
          muid: param37
        },
        vm39 = this;
      module_16.q(record38).then(function (param43) {
        if (vm39.displayPageList = [], param43.data.code == 0) {
          var local44 = param43.data.layer;
          if (local44.length > 0) for (var local45 = 0; local45 < local44.length; local45++) {
            var record46 = {};
            record46.label = local44[local45].PageName;
            record46.value = local44[local45].PageId;
            record46.pageType = local44[local45].PageType;
            record46.pageModelUuid = local44[local45].modelId;
            vm39.displayPageList.push(record46);
          }
        }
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
            name: vm52.form.getFieldValue("name"),
            dec: vm52.form.getFieldValue("dec"),
            configUid: vm52.form.getFieldValue("configurationModel"),
            PageUUID: vm52.form.getFieldValue("configurationPageUUID"),
            type: 500
          };
          module_17.a(record58).then(function (param61) {
            vm53.messageShowLoad = false;
            param61.data.code == 2002 && (vm53.$message.success(vm53.$t("dataModel.modelAddSuccess"), 3), vm53.$router.push("/DeviceModel/BACnetModel"));
          }).catch(function () {
            vm53.messageShowLoad = false;
            vm53.$message.error(vm53.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/BACnetModel");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-bc524b0c.css"></style>
<style src="@/styles/chunks/chunk-ea9124b2.css"></style>
