<template>
<a-card :body-style="{padding:'24px 32px'}" :bordered="false">
  <a-form :form="form" @submit="onSubmit">
    <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
    </a-alert>
    <a-form-item :label="$t('dataModel.static.DataName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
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
        <a-button style="margin-left: 8px" @click="(clickEvent) => (onBlackCLK())">
          {{ $t("dataModel.back") }}</a-button>
        </a-form-item>
      </a-form>
    </a-card>
</template>

<script>import * as monitorApi from "@/api/services/monitorApi.js";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as staticDataApi from "@/api/services/staticDataApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    Mtextarea: TextareaWithCountComponent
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
    isSpec: function (itemValue) {
      return /[~!@#$%^&*<>|'-]/gi.test(itemValue);
    },
    isValidateTxtNonSpec: function (currentValue, charAtValue, fieldValue) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValue2 = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? fieldValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : fieldValue();
      } else fieldValue();
    },
    getSupportDevice: function () {
      var componentInstance = this;
      monitorApi.supportDevice().then(function (response) {
        for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && componentInstance.supportDeviceList.push(response.data.list[numericValue]);
        componentInstance.supportDeviceList.push({
          name: "dataModel.static.DataDevicePublic",
          type: "158"
        });
      });
    },
    onSubmit: function (event) {
      var componentInstance2 = this;
      event.preventDefault();
      this.form.validateFields(function (entryValue) {
        if (!entryValue) {
          componentInstance2.logging = true;
          var nameRecord = {
            Name: componentInstance2.form.getFieldValue("name"),
            DataDeviceType: parseInt(componentInstance2.form.getFieldValue("DataDeviceType")),
            DataType: parseInt(componentInstance2.form.getFieldValue("DataType")),
            DataDefaultValue: componentInstance2.form.getFieldValue("DataDefaultValue"),
            DataUnit: componentInstance2.form.getFieldValue("DataUnit"),
            DataDescription: componentInstance2.form.getFieldValue("description")
          };
          staticDataApi.addStaticData(nameRecord).then(componentInstance2.addResponse);
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SystemData");
    },
    addResponse: function (response2) {
      this.logging = false;
      response2.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.$router.push("/DeviceModel/SystemData")) : response2.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-08638ec8.css"></style>
