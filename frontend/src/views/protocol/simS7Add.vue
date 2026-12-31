<template>
<a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
  <a-card :body-style="{padding:'24px 32px'}" :bordered="false">
    <a-form :form="form" @submit="onSubmit">
      <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
      </a-alert>
      <a-form-item :label="$t('dataModel.modelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,message:$t('dataModel.modelName'),whitespace:true}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('dataModel.modelDec')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-textarea autocomplete="autocomplete" v-decorator="['dec',{rules:[{required:true,message:$t('dataModel.modelDec'),whitespace:true}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :label="$t('device.deviceConfigurationModelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-decorator="['configurationModel',{rules:[{required:false,message:$t('device.deviceConfigurationModelName')}]}]" @select="GetDisplayPage">
          <template v-for="(item, index) in configurationModel">
            <a-select-option :value="item.uuid" :key="index">
              {{ item.name }}</a-select-option>
            </template>
          </a-select>
        </a-form-item>
        <a-form-item :label="$t('device.deviceConfigurationPageName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-select v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
            <template v-for="(item, index) in displayPageList">
              <a-select-option :value="item.value" :key="index">
                {{ item.label }}</a-select-option>
              </template>
            </a-select>
          </a-form-item>
          <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
            <span slot="label">
              {{ $t('dataModel.DataFormat') }}
              <a-tooltip :title="$t('dataModel.DataFormatTips')">
                <a-icon type="question-circle-o">
                </a-icon>
              </a-tooltip>
            </span>
            <a-select autocomplete="autocomplete" v-decorator="['DataFormat',{rules:[{required:true,message:$t('dataModel.DataFormat'),whitespace:true}]}]">
              <a-select-option value="BigEndian">
                {{ $t('dataModel.DataFormatBigEndian') }}</a-select-option>
                <a-select-option value="LittleEndian">
                  {{ $t('dataModel.DataFormatLittleEndian') }}</a-select-option>
                </a-select>
              </a-form-item>
              <a-form-item style="margin-top: 24px" :wrapperCol="{span:10,offset:7}">
                <a-button type="primary" htmlType="submit">
                  {{ $t('dataModel.add') }}</a-button>
                  <a-button style="margin-left: 8px" @click="onBlackCLK()">
                    {{ $t('dataModel.back') }}</a-button>
                  </a-form-item>
                </a-form>
              </a-card>
            </a-spin>
</template>

<script>import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as s7Api from "@/api/services/s7Api.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
      var componentInstance = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (response) {
        var resultRecord = {};
        if (null != response.data.list) {
          for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
            resultRecord.name = response.data.list[numericValue].name;
            resultRecord.description = response.data.list[numericValue].description;
            resultRecord.uuid = response.data.list[numericValue].displayUid;
            componentInstance.configurationModel.push(resultRecord);
            resultRecord = {};
          }
        }
      });
    },
    GetDisplayPage: function (itemValue) {
      var muidRecord = {
          muid: itemValue
        },
        componentInstance2 = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response2) {
        if (componentInstance2.displayPageList = [], response2.data.code == 0) {
          var layerValue = response2.data.layer;
          if (layerValue.length > 0) for (var numericValue2 = 0; numericValue2 < layerValue.length; numericValue2++) {
            var resultRecord2 = {};
            resultRecord2.label = layerValue[numericValue2].PageName;
            resultRecord2.value = layerValue[numericValue2].PageId;
            resultRecord2.pageType = layerValue[numericValue2].PageType;
            resultRecord2.pageModelUuid = layerValue[numericValue2].modelId;
            componentInstance2.displayPageList.push(resultRecord2);
          }
        }
      });
    },
    onSubmit: function (event) {
      var componentInstance3 = this;
      event.preventDefault();
      var componentInstance4 = this;
      this.form.validateFields(function (currentValue) {
        if (!currentValue) {
          componentInstance3.messageShowLoad = true;
          var entityRecord = {
            name: componentInstance3.form.getFieldValue("name"),
            dec: componentInstance3.form.getFieldValue("dec"),
            type: 15,
            DataFormat: componentInstance3.form.getFieldValue("DataFormat"),
            configUid: componentInstance3.form.getFieldValue("configurationModel"),
            PageUUID: componentInstance3.form.getFieldValue("configurationPageUUID")
          };
          s7Api.addS7Model(entityRecord).then(function (response3) {
            componentInstance4.messageShowLoad = false;
            response3.data.code == 2002 && (componentInstance4.$message.success(componentInstance4.$t("dataModel.modelAddSuccess"), 3), componentInstance4.$router.push("/DeviceModel/SiemensS7Model"));
          }).catch(function () {
            componentInstance4.messageShowLoad = false;
            componentInstance4.$message.error(componentInstance4.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SiemensS7Model");
    },
    handleSelectChange: function (fieldValue) {
      this.modbusConnectType = fieldValue;
    }
  }
};</script>
<style>
.ant-form-item[data-v-f6e557d8]{margin-bottom:5px}
</style>

