<template>
<a-card :body-style="{padding:&quot;24px 32px&quot;}" :bordered="false">
  <a-form :form="form" @submit="onSubmit">
    <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
    </a-alert>
    <a-form-item :label="$t(&quot;dataModel.static.DataName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;),whitespace:true}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t(&quot;dataModel.static.DataType&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-select autocomplete="autocomplete" v-decorator="[&quot;DataType&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.static.DataType&quot;),whitespace:true}]}]">
      </a-select>
    </a-form-item>
    <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
      <span slot="label">
        {{ " "+$t("dataModel.static.DataDeviceType")+"\xA0 " }}
        <a-tooltip :title="$t(&quot;dataModel.static.DataDevicePublicTips&quot;)">
          <a-icon type="question-circle-o">
          </a-icon>
        </a-tooltip>
      </span>
      <a-select autocomplete="autocomplete" v-decorator="[&quot;DataDeviceType&quot;,{initialValue:&quot;158&quot;,rules:[{required:true,message:$t(&quot;dataModel.static.DataDeviceType&quot;),whitespace:true}]}]">
      </a-select>
    </a-form-item>
    <a-form-item :label="$t(&quot;dataModel.static.DataDefaultValue&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="[&quot;DataDefaultValue&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataDefaultValue&quot;),whitespace:true,initialValue:162}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t(&quot;dataModel.static.DataUnit&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="[&quot;DataUnit&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataUnit&quot;),whitespace:true}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t(&quot;dataModel.static.DataDec&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;description&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataDec&quot;)}]}]">
      </Mtextarea>
    </a-form-item>
    <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
      <a-button type="primary" htmlType="submit">
        {{ $t("dataModel.add") }}</a-button>
        <a-button style="margin-left: 8px" @click="(event63) => (onBlackCLK())">
          {{ $t("dataModel.back") }}</a-button>
        </a-form-item>
      </a-form>
    </a-card>
</template>

<script>import * as module_10 from "@/constants/modules/600d.js";
import * as module_11 from "@/constants/modules/comp_daf8.js";
import * as module_12 from "@/api/services/abcc.js";
import * as module_14 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_028b from "@/constants/modules/028b.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_abcc from "@/api/services/abcc.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_da00 from "@/constants/modules/da00.js";
export default {
  name: "StaticModelDetail",
  data: function () {
    return {
      error: "",
      form: this.$form.createForm(this),
      version: 1,
      textAreValue: "",
      supportDeviceList: [],
      securityLevel: 1,
      DataTypeList: []
    };
  },
  components: {
    Mtextarea: module_11.a
  },
  computed: {
    desc: function () {
      return this.$t("pageDesc");
    }
  },
  mounted: function () {
    this.DataTypeList = [{
      name: this.$t("dataModel.static.DataTypeInt"),
      value: 1
    }, {
      name: this.$t("dataModel.static.DataTypeString"),
      value: 2
    }, {
      name: this.$t("dataModel.static.DataTypeDouble"),
      value: 3
    }, {
      name: this.$t("dataModel.static.DataTypeJson"),
      value: 4
    }];
    this.getSupportDevice();
  },
  methods: {
    isSpec: function (param25) {
      return /[~!@#$%^&*<>|'-]/gi.test(param25);
    },
    isValidateTxtNonSpec: function (param27, param28, param29) {
      if (null != param28 && "" !== param28) {
        var local30 = param28.charAt(0);
        this.isSpec(param28) || -1 !== param28.indexOf(" ") || !isNaN(parseFloat(local30)) && isFinite(local30) ? param29(new Error(this.$t("status.noSpecialCharOrSpace"))) : param29();
      } else param29();
    },
    getSupportDevice: function () {
      var vm35 = this;
      module_10.m().then(function (param37) {
        for (var local38 = 0; local38 < param37.data.list.length; local38++) param37.data.list[local38].type != 7 && param37.data.list[local38].type != 6 && vm35.supportDeviceList.push(param37.data.list[local38]);
        vm35.supportDeviceList.push({
          name: "dataModel.static.DataDevicePublic",
          type: "158"
        });
      });
    },
    onSubmit: function (param41) {
      var vm42 = this;
      param41.preventDefault();
      this.form.validateFields(function (param45) {
        if (!param45) {
          vm42.logging = true;
          var record46 = {
            Name: vm42.form.getFieldValue("name"),
            DataDeviceType: parseInt(vm42.form.getFieldValue("DataDeviceType")),
            DataType: parseInt(vm42.form.getFieldValue("DataType")),
            DataDefaultValue: vm42.form.getFieldValue("DataDefaultValue"),
            DataUnit: vm42.form.getFieldValue("DataUnit"),
            DataDescription: vm42.form.getFieldValue("description")
          };
          module_12.b(record46).then(vm42.addResponse);
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SystemData");
    },
    addResponse: function (param49) {
      this.logging = false;
      param49.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.$router.push("/DeviceModel/SystemData")) : param49.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-08638ec8.css"></style>
