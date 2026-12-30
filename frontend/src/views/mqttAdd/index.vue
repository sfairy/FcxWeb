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
          <a-button style="margin-left: 8px" @click="(event185) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-card>
    </a-spin>
</template>

<script>import * as module_126 from "@/api/services/346a.js";
import * as module_127 from "@/constants/modules/456a.js";
import * as module_129 from "@/utils/modules/2877.js";
import * as __inline_346a from "@/api/services/346a.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_42ff from "@/constants/modules/42ff.js";
export default {
  name: "MqttModelAdd",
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
      var vm139 = this;
      module_127.p({
        DisplayType: 1
      }).then(function (param141) {
        var record142 = {};
        if (null != param141.data.list) {
          for (var local143 = 0; local143 < param141.data.list.length; local143++) {
            record142.name = param141.data.list[local143].name;
            record142.description = param141.data.list[local143].description;
            record142.uuid = param141.data.list[local143].displayUid;
            vm139.configurationModel.push(record142);
            record142 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param147) {
      var record148 = {
          muid: param147
        },
        vm149 = this;
      module_127.q(record148).then(function (param153) {
        if (vm149.displayPageList = [], param153.data.code == 0) {
          var local154 = param153.data.layer;
          if (local154.length > 0) for (var local155 = 0; local155 < local154.length; local155++) {
            var record156 = {};
            record156.label = local154[local155].PageName;
            record156.value = local154[local155].PageId;
            record156.pageType = local154[local155].PageType;
            record156.pageModelUuid = local154[local155].modelId;
            vm149.displayPageList.push(record156);
          }
        }
      });
    },
    onSubmit: function (param161) {
      var vm162 = this;
      param161.preventDefault();
      var vm163 = this;
      this.form.validateFields(function (param167) {
        if (!param167) {
          vm162.messageShowLoad = true;
          var record168 = {
            name: vm162.form.getFieldValue("name"),
            dec: vm162.form.getFieldValue("dec"),
            configUid: vm162.form.getFieldValue("configurationModel"),
            PageUUID: vm162.form.getFieldValue("configurationPageUUID"),
            type: 20
          };
          module_126.a(record168).then(function (param171) {
            vm163.messageShowLoad = false;
            param171.data.code == 2002 && (vm163.$message.success(vm163.$t("dataModel.modelAddSuccess"), 3), vm163.$router.push("/DeviceModel/MqttModel"));
          }).catch(function () {
            vm163.messageShowLoad = false;
            vm163.$message.error(vm163.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/MqttModel");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-680d6813.css"></style>
<style src="@/styles/chunks/chunk-fbabfecc.css"></style>
