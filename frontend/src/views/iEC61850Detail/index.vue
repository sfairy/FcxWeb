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
          <a-button style="margin-left: 8px" @click="(event233) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-spin>
    </a-card>
</template>

<script>import * as module_156 from "@/api/services/52ae.js";
import * as module_157 from "@/api/services/95ad.js";
import * as module_158 from "@/constants/modules/456a.js";
import * as module_160 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_95ad from "@/api/services/95ad.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_62e74 from "@/constants/modules/62e74.js";
export default {
  name: "OPCUAModelDetail",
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
      var vm171 = this;
      module_158.p({
        DisplayType: 1
      }).then(function (param173) {
        var record174 = {};
        if (null != param173.data.list) {
          for (var local175 = 0; local175 < param173.data.list.length; local175++) {
            record174.name = param173.data.list[local175].name;
            record174.description = param173.data.list[local175].description;
            record174.uuid = param173.data.list[local175].displayUid;
            vm171.configurationModel.push(record174);
            record174 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param179) {
      var record180 = {
          muid: param179
        },
        vm181 = this;
      module_158.q(record180).then(function (param185) {
        if (vm181.displayPageList = [], param185.data.code == 0) {
          var local186 = param185.data.layer;
          if (!Array.isArray(local186)) local186 = [];
          if (local186.length > 0) for (var local187 = 0; local187 < local186.length; local187++) {
            var record188 = {};
            record188.label = local186[local187].PageName;
            record188.value = local186[local187].PageId;
            record188.pageType = local186[local187].PageType;
            record188.pageModelUuid = local186[local187].modelId;
            vm181.displayPageList.push(record188);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var vm193 = this,
        record194 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_156.c(record194).then(function (param197) {
        vm193.GetDisplayPage(param197.data.data.configUid);
        vm193.messageShowLoad = false;
        vm193.modbusConnectType = param197.data.data.modbusConnectType;
        vm193.form.setFieldsValue({
          name: param197.data.data.name,
          dec: param197.data.data.dec,
          configurationModel: param197.data.data.configUid,
          configurationPageUUID: param197.data.data.PageUUID
        });
      });
    },
    onSubmit: function (param199) {
      var vm200 = this;
      param199.preventDefault();
      var vm201 = this;
      this.form.validateFields(function (param205) {
        if (!param205) {
          vm200.messageShowLoad = true;
          var record206 = {
            uuid: vm200.$route.params.uid,
            data: {
              name: vm200.form.getFieldValue("name"),
              dec: vm200.form.getFieldValue("dec"),
              configUid: vm200.form.getFieldValue("configurationModel"),
              PageUUID: vm200.form.getFieldValue("configurationPageUUID"),
              type: 350
            }
          };
          module_157.c(record206).then(function (param209) {
            vm201.messageShowLoad = false;
            param209.data.code == 200 ? vm201.$message.success(vm201.$t("dataModel.editSuccess"), 3) : vm201.$message.error(vm201.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm201.messageShowLoad = false;
            vm201.$message.error(vm201.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/IEC61850Model");
    },
    handleSelectChange: function (param211) {
      this.modbusConnectType = param211;
    },
    handleConnectionSelectChange: function (param213) {
      this.OPCUAConnectType = param213;
    },
    handleSecurityModesChange: function (param215) {
      this.SecurityModes = param215;
    },
    handleSecurityPolicyChange: function (param217) {
      this.SecurityPolicy = param217;
    },
    handleAuthenticationChange: function (param219) {
      this.Authentication = param219;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-9d01ef58.css"></style>
