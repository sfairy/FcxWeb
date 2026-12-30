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
          <a-button style="margin-left: 8px" @click="(event229) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-spin>
    </a-card>
</template>

<script>import * as module_162 from "@/api/services/52ae.js";
import * as module_163 from "@/api/services/a4cc.js";
import * as module_164 from "@/constants/modules/456a.js";
import * as module_166 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_a4cc from "@/api/services/a4cc.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_16b8 from "@/constants/modules/16b8.js";
export default {
  name: "BACnetModelDetail",
  data: function () {
    return {
      error: "",
      COMList: [],
      isCharge: true,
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
  components: {},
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
      var vm177 = this;
      module_164.p({
        DisplayType: 1
      }).then(function (param179) {
        var record180 = {};
        if (null != param179.data.list) {
          for (var local181 = 0; local181 < param179.data.list.length; local181++) {
            record180.name = param179.data.list[local181].name;
            record180.description = param179.data.list[local181].description;
            record180.uuid = param179.data.list[local181].displayUid;
            vm177.configurationModel.push(record180);
            record180 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param185) {
      var record186 = {
          muid: param185
        },
        vm187 = this;
      module_164.q(record186).then(function (param191) {
        if (vm187.displayPageList = [], param191.data.code == 0) {
          var local192 = param191.data.layer;
          if (!Array.isArray(local192)) local192 = [];
          if (local192.length > 0) for (var local193 = 0; local193 < local192.length; local193++) {
            var record194 = {};
            record194.label = local192[local193].PageName;
            record194.value = local192[local193].PageId;
            record194.pageType = local192[local193].PageType;
            record194.pageModelUuid = local192[local193].modelId;
            vm187.displayPageList.push(record194);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var vm199 = this,
        record200 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_162.c(record200).then(function (param203) {
        vm199.GetDisplayPage(param203.data.data.configUid);
        vm199.messageShowLoad = false;
        vm199.isCharge = false;
        vm199.CodeContent = param203.data.data.MqttSetDataFormat;
        setTimeout(function () {
          vm199.isCharge = true;
          vm199.form.setFieldsValue({
            name: param203.data.data.name,
            dec: param203.data.data.dec,
            configurationModel: param203.data.data.configUid,
            configurationPageUUID: param203.data.data.PageUUID
          });
        }, 200);
      });
    },
    onSubmit: function (param205) {
      var vm206 = this;
      param205.preventDefault();
      var vm207 = this;
      this.form.validateFields(function (param211) {
        if (!param211) {
          vm206.messageShowLoad = true;
          var record212 = {
            uuid: vm206.$route.params.uid,
            data: {
              name: vm206.form.getFieldValue("name"),
              dec: vm206.form.getFieldValue("dec"),
              configUid: vm206.form.getFieldValue("configurationModel"),
              PageUUID: vm206.form.getFieldValue("configurationPageUUID"),
              type: 500
            }
          };
          module_163.c(record212).then(function (param215) {
            vm207.messageShowLoad = false;
            param215.data.code == 200 ? vm207.$message.success(vm207.$t("dataModel.editSuccess"), 3) : vm207.$message.error(vm207.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm207.messageShowLoad = false;
            vm207.$message.error(vm207.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/BACnetModel");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-711dd816.css"></style>
