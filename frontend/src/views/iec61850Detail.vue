<template>
<a-card>
  <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
    <a-form :form="form" @submit="onSubmit">
      <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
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
        </a-select>
      </a-form-item>
      <a-form-item :label="$t('device.deviceConfigurationPageName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
        </a-select>
      </a-form-item>
      <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
        <a-button type="primary" htmlType="submit">
          {{ $t("dataModel.add") }}</a-button>
          <a-button style="margin-left: 8px" @click="(clickEvent) => (onBlackCLK())">
            {{ $t("dataModel.back") }}</a-button>
          </a-form-item>
        </a-form>
      </a-spin>
    </a-card>
</template>

<script>import * as snmpApi from "@/api/services/snmpApi.js";
import * as iec61850Api from "@/api/services/iec61850Api.js";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
          if (!Array.isArray(layerValue)) layerValue = [];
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
    getSingleModelDetail: function () {
      var componentInstance3 = this,
        uuidRecord = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      snmpApi.snmpmodelget(uuidRecord).then(function (response3) {
        componentInstance3.GetDisplayPage(response3.data.data.configUid);
        componentInstance3.messageShowLoad = false;
        componentInstance3.modbusConnectType = response3.data.data.modbusConnectType;
        componentInstance3.form.setFieldsValue({
          name: response3.data.data.name,
          dec: response3.data.data.dec,
          configurationModel: response3.data.data.configUid,
          configurationPageUUID: response3.data.data.PageUUID
        });
      });
    },
    onSubmit: function (event) {
      var componentInstance4 = this;
      event.preventDefault();
      var componentInstance5 = this;
      this.form.validateFields(function (currentValue) {
        if (!currentValue) {
          componentInstance4.messageShowLoad = true;
          var uuidRecord2 = {
            uuid: componentInstance4.$route.params.uid,
            data: {
              name: componentInstance4.form.getFieldValue("name"),
              dec: componentInstance4.form.getFieldValue("dec"),
              configUid: componentInstance4.form.getFieldValue("configurationModel"),
              PageUUID: componentInstance4.form.getFieldValue("configurationPageUUID"),
              type: 350
            }
          };
          iec61850Api.iec61850ModelEdit(uuidRecord2).then(function (response4) {
            componentInstance5.messageShowLoad = false;
            response4.data.code == 200 ? componentInstance5.$message.success(componentInstance5.$t("dataModel.editSuccess"), 3) : componentInstance5.$message.error(componentInstance5.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            componentInstance5.messageShowLoad = false;
            componentInstance5.$message.error(componentInstance5.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/IEC61850Model");
    },
    handleSelectChange: function (fieldValue) {
      this.modbusConnectType = fieldValue;
    },
    handleConnectionSelectChange: function (entryValue) {
      this.OPCUAConnectType = entryValue;
    },
    handleSecurityModesChange: function (dataValue) {
      this.SecurityModes = dataValue;
    },
    handleSecurityPolicyChange: function (optionValue) {
      this.SecurityPolicy = optionValue;
    },
    handleAuthenticationChange: function (inputValue) {
      this.Authentication = inputValue;
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-9d01ef58.css"></style>
