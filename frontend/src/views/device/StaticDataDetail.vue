<template>
<a-card :body-style="{padding:'24px 32px'}" :bordered="false">
  <a-form :form="form" @submit="onSubmit">
    <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
    </a-alert>
    <a-form-item :label="$t('dataModel.static.DataName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t('dataModel.static.DataType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-select autocomplete="autocomplete" v-decorator="['DataType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
        <template v-for="item in DataTypeList">
          <a-select-option :value="item.value.toString()" :key="item.value">
            {{ $t(item.name) }}</a-select-option>
          </template>
        </a-select>
      </a-form-item>
      <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
        <span slot="label">
          {{ $t('dataModel.static.DataDeviceType') }}
          <a-tooltip :title="$t('dataModel.static.DataDevicePublicTips')">
            <a-icon type="question-circle-o">
            </a-icon>
          </a-tooltip>
        </span>
        <a-select autocomplete="autocomplete" v-decorator="['DataDeviceType',{initialValue:'158',rules:[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]}]">
          <template v-for="(item, index) in supportDeviceList">
            <a-select-option :value="item.type.toString()" :key="index">
              {{ $t(item.name) }}</a-select-option>
            </template>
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
          <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['description',{rules:[{required:true,message:$t('dataModel.static.DataDec')}]}]" v-model="textAreValue">
          </Mtextarea>
        </a-form-item>
        <a-form-item style="margin-top: 24px" :wrapperCol="{span:10,offset:7}">
          <a-button type="primary" htmlType="submit">
            {{ $t('dataModel.add') }}</a-button>
            <a-button style="margin-left: 8px" @click="onBlackCLK()">
              {{ $t('dataModel.back') }}</a-button>
            </a-form-item>
          </a-form>
        </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as staticDataApi from "@/api/services/StaticDataApi";
export default defineLooseComponent({
  name: "StaticModelDetail",
  data: function(this: any) {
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
    desc: function(this: any) {
      return this.$t("pageDesc");
    }
  },
  mounted: function(this: any) {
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
    isSpec: function(this: any, itemValue?: any) {
      return /[~!@#$%^&*<>|'-]/gi.test(itemValue);
    },
    isValidateTxtNonSpec: function(this: any, currentValue?: any, charAtValue?: any, fieldValue?: any) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? fieldValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : fieldValue();
      } else fieldValue();
    },
    getSupportDevice: function(this: any) {
      var componentInstance = this;
      monitorApi.supportDevice().then(function(this: any, response?: any) {
        for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && componentInstance.supportDeviceList.push(response.data.list[numericValue]);
        componentInstance.supportDeviceList.push({
          name: "dataModel.static.DataDevicePublic",
          type: "158"
        });
      });
    },
    onSubmit: function(this: any, event?: any) {
      var componentInstanceSecondary = this;
      event.preventDefault();
      this.form.validateFields(function(this: any, entryValue?: any) {
        if (!entryValue) {
          componentInstanceSecondary.logging = true;
          var nameRecord: Record<string, any> = {
            Name: componentInstanceSecondary.form.getFieldValue("name"),
            DataDeviceType: parseInt(componentInstanceSecondary.form.getFieldValue("DataDeviceType")),
            DataType: parseInt(componentInstanceSecondary.form.getFieldValue("DataType")),
            DataDefaultValue: componentInstanceSecondary.form.getFieldValue("DataDefaultValue"),
            DataUnit: componentInstanceSecondary.form.getFieldValue("DataUnit"),
            DataDescription: componentInstanceSecondary.form.getFieldValue("description")
          };
          staticDataApi.addStaticData(nameRecord).then(componentInstanceSecondary.addResponse);
        }
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/SystemData");
    },
    addResponse: function(this: any, responseSecondary?: any) {
      this.logging = false;
      responseSecondary.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.$router.push("/DeviceModel/SystemData")) : responseSecondary.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    }
  }
});
</script>
<style src="@/styles/views/device/StaticDataDetail.css"></style>
