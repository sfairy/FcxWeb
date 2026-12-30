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
          {{ " "+$t("dataModel.Mqtt.setContent")+"\xA0 " }}
          <a-tooltip :title="$t(&quot;dataModel.Mqtt.setContentSm&quot;)">
            <a-icon type="question-circle-o">
            </a-icon>
          </a-tooltip>
        </span>
        <template v-if="isCharge">
          <code-editor :value="CodeContent" language="javascript" @input="changeTextarea">
          </code-editor>
        </template>
        <template v-else>
        </template>
      </a-form-item>
      <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
        <a-button type="primary" htmlType="submit">
          {{ $t("dataModel.add") }}</a-button>
          <a-button style="margin-left: 8px" @click="(event185) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-spin>
    </a-card>
</template>

<script>import * as module_114 from "@/api/services/52ae.js";
import * as module_115 from "@/constants/modules/comp_6260.js";
import * as module_116 from "@/api/services/346a.js";
import * as module_117 from "@/constants/modules/456a.js";
import * as module_119 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_6260 from "@/utils/modules/6260.js";
import * as __inline_346a from "@/api/services/346a.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_c1c8 from "@/constants/modules/c1c8.js";
export default {
  name: "MqttModelDetail",
  data: function () {
    return {
      error: "",
      COMList: [],
      isCharge: true,
      CodeContent: "{\n\t\"rrr\": \"{{.Identifier}}\",\n\t\"SetValue\": {{.SetValue}},\n\t\"ID\":\"{{.ClientID}}\"\n}",
      CertificatePrivateKey: "",
      CertificatePath: "",
      OPCUAConnectType: 1,
      SecurityModes: 1,
      SecurityPolicy: 1,
      Authentication: 1,
      configurationModel: [],
      displayPageList: [],
      messageShowLoad: false,
      form: this.$form.createForm(this)
    };
  },
  components: {
    codeEditor: module_115.a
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
    changeTextarea: function (param131) {
      this.CodeContent = param131;
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var vm133 = this;
      module_117.p({
        DisplayType: 1
      }).then(function (param135) {
        var record136 = {};
        if (null != param135.data.list) {
          for (var local137 = 0; local137 < param135.data.list.length; local137++) {
            record136.name = param135.data.list[local137].name;
            record136.description = param135.data.list[local137].description;
            record136.uuid = param135.data.list[local137].displayUid;
            vm133.configurationModel.push(record136);
            record136 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param141) {
      var record142 = {
          muid: param141
        },
        vm143 = this;
      module_117.q(record142).then(function (param147) {
        if (vm143.displayPageList = [], param147.data.code == 0) {
          var local148 = param147.data.layer;
          if (!Array.isArray(local148)) local148 = [];
          if (local148.length > 0) for (var local149 = 0; local149 < local148.length; local149++) {
            var record150 = {};
            record150.label = local148[local149].PageName;
            record150.value = local148[local149].PageId;
            record150.pageType = local148[local149].PageType;
            record150.pageModelUuid = local148[local149].modelId;
            vm143.displayPageList.push(record150);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var vm155 = this,
        record156 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_114.c(record156).then(function (param159) {
        vm155.GetDisplayPage(param159.data.data.configUid);
        vm155.messageShowLoad = false;
        vm155.isCharge = false;
        vm155.CodeContent = param159.data.data.MqttSetDataFormat;
        setTimeout(function () {
          vm155.isCharge = true;
          vm155.form.setFieldsValue({
            name: param159.data.data.name,
            dec: param159.data.data.dec,
            configurationModel: param159.data.data.configUid,
            configurationPageUUID: param159.data.data.PageUUID
          });
        }, 200);
      });
    },
    onSubmit: function (param161) {
      var vm162 = this;
      param161.preventDefault();
      var vm163 = this;
      this.form.validateFields(function (param167) {
        if (!param167) {
          if (vm162.CodeContent.length == 0) return void vm163.$message.error(vm163.$t("dataModel.Mqtt.setContentLength"), 3);
          vm162.messageShowLoad = true;
          var record168 = {
            uuid: vm162.$route.params.uid,
            data: {
              name: vm162.form.getFieldValue("name"),
              dec: vm162.form.getFieldValue("dec"),
              configUid: vm162.form.getFieldValue("configurationModel"),
              PageUUID: vm162.form.getFieldValue("configurationPageUUID"),
              MqttSetDataFormat: vm162.CodeContent,
              type: 20
            }
          };
          module_116.c(record168).then(function (param171) {
            vm163.messageShowLoad = false;
            param171.data.code == 200 ? vm163.$message.success(vm163.$t("dataModel.editSuccess"), 3) : vm163.$message.error(vm163.$t("dataModel.editFailed"), 3);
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
<style src="@/styles/chunks/chunk-3b168c95.css"></style>
