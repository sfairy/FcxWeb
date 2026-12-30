<template>
<a-card :body-style="{padding:'24px 32px'}" :bordered="false">
  <a-form :form="form" @submit="onSubmit">
    <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
    </a-alert>
    <a-form-item :label="$t('dataModel.static.DataName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,message:$t('dataModel.static.DataName'),whitespace:true}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t('dataModel.static.DataType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-select autocomplete="autocomplete" v-decorator="['DataType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
      </a-select>
    </a-form-item>
    <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
      <span slot="label">
        {{ " "+$t("dataModel.static.DataDeviceType")+"\xA0 " }}
        <a-tooltip :title="$t('dataModel.static.DataDevicePublicTips')">
          <a-icon type="question-circle-o">
          </a-icon>
        </a-tooltip>
      </span>
      <a-select autocomplete="autocomplete" v-decorator="['DataDeviceType',{initialValue:'158',rules:[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]}]">
      </a-select>
    </a-form-item>
    <a-form-item :label="$t('dataModel.static.DataDefaultValue')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="['DataDefaultValue',{rules:[{required:true,message:$t('dataModel.static.DataDefaultValue'),whitespace:true,initialValue:162}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t('dataModel.static.DataUnit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="['DataUnit',{rules:[{required:true,message:$t('dataModel.static.DataUnit'),whitespace:true}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t('dataModel.static.DataDec')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="['description',{rules:[{required:true,message:$t('dataModel.static.DataDec')}]}]">
      </Mtextarea>
    </a-form-item>
    <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
      <a-button type="primary" htmlType="submit">
        {{ $t("dataModel.add") }}</a-button>
        <a-button style="margin-left: 8px" @click="(event299) => (onBlackCLK())">
          {{ $t("dataModel.back") }}</a-button>
        </a-form-item>
      </a-form>
    </a-card>
</template>

<script>import * as module_256 from "@/constants/modules/600d.js";
import * as module_257 from "@/constants/modules/comp_daf8.js";
import * as module_258 from "@/api/services/abcc.js";
import * as module_260 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_028b from "@/constants/modules/028b.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_abcc from "@/api/services/abcc.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_78f1 from "@/constants/modules/78f1.js";
export default {
  name: "StaticModelAdd",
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
    Mtextarea: module_257.a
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
    getSupportDevice: function () {
      var vm271 = this;
      module_256.m().then(function (param273) {
        for (var local274 = 0; local274 < param273.data.list.length; local274++) param273.data.list[local274].type != 7 && param273.data.list[local274].type != 6 && vm271.supportDeviceList.push(param273.data.list[local274]);
        vm271.supportDeviceList.push({
          name: "dataModel.static.DataDevicePublic",
          type: "158"
        });
      });
    },
    onSubmit: function (param277) {
      var vm278 = this;
      param277.preventDefault();
      this.form.validateFields(function (param281) {
        if (!param281) {
          vm278.logging = true;
          var record282 = {
            Name: vm278.form.getFieldValue("name"),
            DataDeviceType: parseInt(vm278.form.getFieldValue("DataDeviceType")),
            DataType: parseInt(vm278.form.getFieldValue("DataType")),
            DataDefaultValue: vm278.form.getFieldValue("DataDefaultValue"),
            DataUnit: vm278.form.getFieldValue("DataUnit"),
            DataDescription: vm278.form.getFieldValue("description")
          };
          module_258.b(record282).then(vm278.addResponse);
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SystemData");
    },
    addResponse: function (param285) {
      this.logging = false;
      param285.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.$router.push("/DeviceModel/SystemData")) : param285.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-e8e26c4a.css"></style>
