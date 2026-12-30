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
          <a-button style="margin-left: 8px" @click="(event337) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-spin>
    </a-card>
</template>

<script>import * as module_268 from "@/api/services/52ae.js";
import * as module_269 from "@/api/services/0e1f.js";
import * as module_270 from "@/constants/modules/456a.js";
import * as module_272 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_0e1f from "@/api/services/0e1f.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_a64f from "@/constants/modules/a64f.js";
export default {
  name: "HJ212ModelDetail",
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
    changeTextarea: function (param283) {
      this.CodeContent = param283;
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var vm285 = this;
      module_270.p({
        DisplayType: 1
      }).then(function (param287) {
        var record288 = {};
        if (null != param287.data.list) {
          for (var local289 = 0; local289 < param287.data.list.length; local289++) {
            record288.name = param287.data.list[local289].name;
            record288.description = param287.data.list[local289].description;
            record288.uuid = param287.data.list[local289].displayUid;
            vm285.configurationModel.push(record288);
            record288 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param293) {
      var record294 = {
          muid: param293
        },
        vm295 = this;
      module_270.q(record294).then(function (param299) {
        if (vm295.displayPageList = [], param299.data.code == 0) {
          var local300 = param299.data.layer;
          if (!Array.isArray(local300)) local300 = [];
          if (local300.length > 0) for (var local301 = 0; local301 < local300.length; local301++) {
            var record302 = {};
            record302.label = local300[local301].PageName;
            record302.value = local300[local301].PageId;
            record302.pageType = local300[local301].PageType;
            record302.pageModelUuid = local300[local301].modelId;
            vm295.displayPageList.push(record302);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var vm307 = this,
        record308 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_268.c(record308).then(function (param311) {
        vm307.GetDisplayPage(param311.data.data.configUid);
        vm307.messageShowLoad = false;
        vm307.isCharge = false;
        setTimeout(function () {
          vm307.isCharge = true;
          vm307.form.setFieldsValue({
            name: param311.data.data.name,
            dec: param311.data.data.dec,
            configurationModel: param311.data.data.configUid,
            configurationPageUUID: param311.data.data.PageUUID
          });
        }, 200);
      });
    },
    onSubmit: function (param313) {
      var vm314 = this;
      param313.preventDefault();
      var vm315 = this;
      this.form.validateFields(function (param319) {
        if (!param319) {
          vm314.messageShowLoad = true;
          var record320 = {
            uuid: vm314.$route.params.uid,
            data: {
              name: vm314.form.getFieldValue("name"),
              dec: vm314.form.getFieldValue("dec"),
              configUid: vm314.form.getFieldValue("configurationModel"),
              PageUUID: vm314.form.getFieldValue("configurationPageUUID"),
              type: 470
            }
          };
          module_269.c(record320).then(function (param323) {
            vm315.messageShowLoad = false;
            param323.data.code == 200 ? (vm315.$router.push("/DeviceModel/HJ212Model"), vm315.$message.success(vm315.$t("dataModel.editSuccess"), 3)) : vm315.$message.error(vm315.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm315.messageShowLoad = false;
            vm315.$message.error(vm315.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/HJ212Model");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-49ea1512.css"></style>
