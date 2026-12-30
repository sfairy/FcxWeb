<template>
<a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
  <a-card :body-style="{padding:'24px 32px'}" :bordered="false">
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
      <a-form-item :label="$t('dataModel.gatherNumber')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input autocomplete="autocomplete" v-decorator="['gatherNumber',{rules:[{required:true,message:$t('dataModel.gatherNumber'),whitespace:true}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('dataModel.opcuaModel.connection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select autocomplete="autocomplete" v-decorator="['opcuaConnectType',{rules:[{required:true,message:$t('dataModel.opcuaModel.connection'),whitespace:true}]}]" @change="handleConnectionSelectChange">
          <a-select-option value="1">
            {{ $t("dataModel.opcuaModel.connectionTcp") }}</a-select-option>
            <a-select-option value="2">
              {{ $t("dataModel.opcuaModel.connectionHttps") }}</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item :label="$t('dataModel.opcuaModel.SecurityPolicy')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select autocomplete="autocomplete" v-decorator="['SecurityPolicy',{rules:[{required:true,message:$t('dataModel.opcuaModel.SecurityPolicy'),whitespace:true}]}]" @change="handleSecurityPolicyChange">
              <a-select-option value="1">
                {{ $t("dataModel.opcuaModel.SecurityPolicyNone") }}</a-select-option>
                <a-select-option value="2">
                  {{ $t("dataModel.opcuaModel.SecurityPolicyBasic128Rsa15") }}</a-select-option>
                  <a-select-option value="3">
                    {{ $t("dataModel.opcuaModel.SecurityPolicyBasic256") }}</a-select-option>
                    <a-select-option value="4">
                      {{ $t("dataModel.opcuaModel.SecurityPolicyBasic256Sha256") }}
                    </a-select-option>
                    <a-select-option value="5">
                      {{ $t("dataModel.opcuaModel.SecurityPolicyAes128Sha256Rsa0aep") }}
                    </a-select-option>
                    <a-select-option value="6">
                      {{ $t("dataModel.opcuaModel.SecurityPolicyAes256Sha256RsaPss") }}
                    </a-select-option>
                  </a-select>
                </a-form-item>
                <a-form-item :label="$t('dataModel.opcuaModel.SecurityModes')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <a-select autocomplete="autocomplete" v-decorator="['SecurityModes',{rules:[{required:true,message:$t('dataModel.opcuaModel.SecurityModes'),whitespace:true}]}]" @change="handleSecurityModesChange">
                    <a-select-option value="1">
                      {{ $t("dataModel.opcuaModel.SecurityModesNone") }}</a-select-option>
                      <a-select-option value="2">
                        {{ $t("dataModel.opcuaModel.SecurityModesSign") }}</a-select-option>
                        <a-select-option value="3">
                          {{ $t("dataModel.opcuaModel.SecurityModesSignAndEncrypt") }}</a-select-option>
                        </a-select>
                      </a-form-item>
                      <a-form-item :label="$t('dataModel.opcuaModel.Authentication')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                        <a-select autocomplete="autocomplete" v-decorator="['Authentication',{rules:[{required:true,message:$t('dataModel.opcuaModel.Authentication'),whitespace:true}]}]" @change="handleAuthenticationChange">
                          <a-select-option value="1">
                            {{ $t("dataModel.opcuaModel.AuthenticationAnonymous") }}</a-select-option>
                            <a-select-option value="2">
                              {{ $t("dataModel.opcuaModel.AuthenticationUserPassword") }}</a-select-option>
                              <a-select-option value="3">
                                {{ $t("dataModel.opcuaModel.AuthenticationCertificate") }}</a-select-option>
                              </a-select>
                            </a-form-item>
                            <template v-if="2==Authentication">
                              <div>
                                <a-form-item :label="$t('dataModel.opcuaModel.AuthenticationUser')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-input v-decorator="['AuthenticationUser',{rules:[{required:true,message:$t('dataModel.opcuaModel.AuthenticationUser'),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                                <a-form-item :label="$t('dataModel.opcuaModel.AuthenticationPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-input v-decorator="['AuthenticationPassword',{rules:[{required:true,message:$t('dataModel.opcuaModel.AuthenticationPassword'),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                              </div>
                            </template>
                            <template v-else>
                              <template v-if="3==Authentication">
                                <div>
                                  <a-form-item :label="$t('dataModel.opcuaModel.CertificatePath')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                    <a-input v-model="CertificatePath" v-decorator="['CertificatePath',{rules:[{required:true,message:$t('dataModel.opcuaModel.CertificatePath'),whitespace:true}]}]">
                                    </a-input>
                                  </a-form-item>
                                  <a-form-item :label="$t('dataModel.opcuaModel.CertificatePrivateKey')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                    <a-input v-model="CertificatePrivateKey" v-decorator="['CertificatePrivateKey',{rules:[{required:true,message:$t('dataModel.opcuaModel.CertificatePrivateKey'),whitespace:true}]}]">
                                    </a-input>
                                  </a-form-item>
                                </div>
                              </template>
                              <template v-else>
                              </template>
                            </template>
                            <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
                              <a-button type="primary" htmlType="submit">
                                {{ $t("dataModel.add") }}</a-button>
                                <a-button style="margin-left: 8px" @click="(clickEvent) => (onBlackCLK())">
                                  {{ $t("dataModel.back") }}</a-button>
                                </a-form-item>
                              </a-form>
                            </a-card>
                          </a-spin>
</template>

<script>import * as opcuaApi from "@/api/services/opcuaApi.js";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "OpcuaModelAdd",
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
      form: this.$form.createForm(this),
      version: 1,
      value: 1
    };
  },
  mounted: function () {
    this.getConfigurationModel();
    this.$nextTick(function () {
      this.form.setFieldsValue({
        gatherNumber: "30",
        opcuaConnectType: "1",
        SecurityPolicy: "1",
        SecurityModes: "1",
        Authentication: "1"
      });
    });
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
            configUid: componentInstance3.form.getFieldValue("configurationModel"),
            PageUUID: componentInstance3.form.getFieldValue("configurationPageUUID"),
            type: 3,
            gatherNumber: parseInt(componentInstance3.form.getFieldValue("gatherNumber")),
            OPCUAConnectType: parseInt(componentInstance3.form.getFieldValue("opcuaConnectType")),
            OPCUASecurityPolicies: parseInt(componentInstance3.form.getFieldValue("SecurityPolicy")),
            OPCUASecurityModes: parseInt(componentInstance3.form.getFieldValue("SecurityModes")),
            OPCUAAuthModes: parseInt(componentInstance3.form.getFieldValue("Authentication"))
          };
          entityRecord.OPCUAAuthModes == 2 ? (entityRecord.OPCUAConnectUserName = componentInstance3.form.getFieldValue("AuthenticationUser"), entityRecord.OPCUAConnectPassword = componentInstance3.form.getFieldValue("AuthenticationPassword")) : entityRecord.OPCUAAuthModes == 3 && (entityRecord.OPCUACertificatePath = componentInstance3.form.getFieldValue("CertificatePath"), entityRecord.OPCUAPrivateKeyPath = componentInstance3.form.getFieldValue("CertificatePrivateKey"));
          opcuaApi.opcuaModelAdd(entityRecord).then(function (response3) {
            componentInstance4.messageShowLoad = false;
            response3.data.code == 2002 && (componentInstance4.$message.success(componentInstance4.$t("dataModel.modelAddSuccess"), 3), componentInstance4.$router.push("/DeviceModel/OPCUAModel"));
          }).catch(function () {
            componentInstance4.messageShowLoad = false;
            componentInstance4.$message.error(componentInstance4.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/OPCUAModel");
    },
    handleConnectionSelectChange: function (fieldValue) {
      this.OPCUAConnectType = fieldValue;
    },
    handleSecurityModesChange: function (entryValue) {
      this.SecurityModes = entryValue;
    },
    handleSecurityPolicyChange: function (dataValue) {
      this.SecurityPolicy = dataValue;
    },
    handleAuthenticationChange: function (optionValue) {
      this.Authentication = optionValue;
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-45eff2f4.css"></style>
<style src="@legacy-styles/chunks/chunk-0056d488.css"></style>
