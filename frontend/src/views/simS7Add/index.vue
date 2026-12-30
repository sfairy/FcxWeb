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
      <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
        <span slot="label">
          {{ " "+$t("dataModel.DataFormat")+"\xA0 " }}
          <a-tooltip :title="$t(&quot;dataModel.DataFormatTips&quot;)">
            <a-icon type="question-circle-o">
            </a-icon>
          </a-tooltip>
        </span>
        <a-select autocomplete="autocomplete" v-decorator="[&quot;DataFormat&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DataFormat&quot;),whitespace:true}]}]">
          <a-select-option value="BigEndian">
            {{ $t("dataModel.DataFormatBigEndian") }}</a-select-option>
            <a-select-option value="LittleEndian">
              {{ $t("dataModel.DataFormatLittleEndian") }}</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
            <a-button type="primary" htmlType="submit">
              {{ $t("dataModel.add") }}</a-button>
              <a-button style="margin-left: 8px" @click="(event243) => (onBlackCLK())">
                {{ $t("dataModel.back") }}</a-button>
              </a-form-item>
            </a-form>
          </a-card>
        </a-spin>
</template>

<script>import * as module_182 from "@/constants/modules/456a.js";
import * as module_183 from "@/api/services/ff68.js";
import * as module_185 from "@/utils/modules/2877.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_ff68 from "@/api/services/ff68.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_0046 from "@/constants/modules/0046.js";
export default {
  name: "SimS7ModelAdd",
  data: function () {
    return {
      error: "",
      COMList: [],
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
  },
  computed: {
    desc: function () {
      return this.$t("pageDesc");
    }
  },
  methods: {
    getConfigurationModel: function () {
      this.configurationModel = [];
      var vm195 = this;
      module_182.p({
        DisplayType: 1
      }).then(function (param197) {
        var record198 = {};
        if (null != param197.data.list) {
          for (var local199 = 0; local199 < param197.data.list.length; local199++) {
            record198.name = param197.data.list[local199].name;
            record198.description = param197.data.list[local199].description;
            record198.uuid = param197.data.list[local199].displayUid;
            vm195.configurationModel.push(record198);
            record198 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param203) {
      var record204 = {
          muid: param203
        },
        vm205 = this;
      module_182.q(record204).then(function (param209) {
        if (vm205.displayPageList = [], param209.data.code == 0) {
          var local210 = param209.data.layer;
          if (local210.length > 0) for (var local211 = 0; local211 < local210.length; local211++) {
            var record212 = {};
            record212.label = local210[local211].PageName;
            record212.value = local210[local211].PageId;
            record212.pageType = local210[local211].PageType;
            record212.pageModelUuid = local210[local211].modelId;
            vm205.displayPageList.push(record212);
          }
        }
      });
    },
    onSubmit: function (param217) {
      var vm218 = this;
      param217.preventDefault();
      var vm219 = this;
      this.form.validateFields(function (param223) {
        if (!param223) {
          vm218.messageShowLoad = true;
          var record224 = {
            name: vm218.form.getFieldValue("name"),
            dec: vm218.form.getFieldValue("dec"),
            type: 15,
            DataFormat: vm218.form.getFieldValue("DataFormat"),
            configUid: vm218.form.getFieldValue("configurationModel"),
            PageUUID: vm218.form.getFieldValue("configurationPageUUID")
          };
          module_183.a(record224).then(function (param227) {
            vm219.messageShowLoad = false;
            param227.data.code == 2002 && (vm219.$message.success(vm219.$t("dataModel.modelAddSuccess"), 3), vm219.$router.push("/DeviceModel/SiemensS7Model"));
          }).catch(function () {
            vm219.messageShowLoad = false;
            vm219.$message.error(vm219.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SiemensS7Model");
    },
    handleSelectChange: function (param229) {
      this.modbusConnectType = param229;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-6f18a6cb.css"></style>
<style src="@/styles/chunks/chunk-50c1d684.css"></style>
