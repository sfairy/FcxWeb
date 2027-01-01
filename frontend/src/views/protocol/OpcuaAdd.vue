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
          <a-form-item :label="$t('dataModel.gatherNumber')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input autocomplete="autocomplete" v-decorator="['gatherNumber',{rules:[{required:true,message:$t('dataModel.gatherNumber'),whitespace:true}]}]">
            </a-input>
          </a-form-item>
          <a-form-item :label="$t('dataModel.opcuaModel.connection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select autocomplete="autocomplete" v-decorator="['opcuaConnectType',{rules:[{required:true,message:$t('dataModel.opcuaModel.connection'),whitespace:true}]}]" @change="handleConnectionSelectChange">
              <a-select-option value="1">
                {{ $t('dataModel.opcuaModel.connectionTcp') }}</a-select-option>
                <a-select-option value="2">
                  {{ $t('dataModel.opcuaModel.connectionHttps') }}</a-select-option>
                </a-select>
              </a-form-item>
              <a-form-item :label="$t('dataModel.opcuaModel.SecurityPolicy')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                <a-select autocomplete="autocomplete" v-decorator="['SecurityPolicy',{rules:[{required:true,message:$t('dataModel.opcuaModel.SecurityPolicy'),whitespace:true}]}]" @change="handleSecurityPolicyChange">
                  <a-select-option value="1">
                    {{ $t('dataModel.opcuaModel.SecurityPolicyNone') }}</a-select-option>
                    <a-select-option value="2">
                      {{ $t('dataModel.opcuaModel.SecurityPolicyBasic128Rsa15') }}</a-select-option>
                      <a-select-option value="3">
                        {{ $t('dataModel.opcuaModel.SecurityPolicyBasic256') }}</a-select-option>
                        <a-select-option value="4">
                          {{ $t('dataModel.opcuaModel.SecurityPolicyBasic256Sha256') }}
                        </a-select-option>
                        <a-select-option value="5">
                          {{ $t('dataModel.opcuaModel.SecurityPolicyAes128Sha256Rsa0aep') }}
                        </a-select-option>
                        <a-select-option value="6">
                          {{ $t('dataModel.opcuaModel.SecurityPolicyAes256Sha256RsaPss') }}
                        </a-select-option>
                      </a-select>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.opcuaModel.SecurityModes')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select autocomplete="autocomplete" v-decorator="['SecurityModes',{rules:[{required:true,message:$t('dataModel.opcuaModel.SecurityModes'),whitespace:true}]}]" @change="handleSecurityModesChange">
                        <a-select-option value="1">
                          {{ $t('dataModel.opcuaModel.SecurityModesNone') }}</a-select-option>
                          <a-select-option value="2">
                            {{ $t('dataModel.opcuaModel.SecurityModesSign') }}</a-select-option>
                            <a-select-option value="3">
                              {{ $t('dataModel.opcuaModel.SecurityModesSignAndEncrypt') }}</a-select-option>
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t('dataModel.opcuaModel.Authentication')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                            <a-select autocomplete="autocomplete" v-decorator="['Authentication',{rules:[{required:true,message:$t('dataModel.opcuaModel.Authentication'),whitespace:true}]}]" @change="handleAuthenticationChange">
                              <a-select-option value="1">
                                {{ $t('dataModel.opcuaModel.AuthenticationAnonymous') }}</a-select-option>
                                <a-select-option value="2">
                                  {{ $t('dataModel.opcuaModel.AuthenticationUserPassword') }}</a-select-option>
                                  <a-select-option value="3">
                                    {{ $t('dataModel.opcuaModel.AuthenticationCertificate') }}</a-select-option>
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
                                        <a-input v-decorator="['CertificatePath',{rules:[{required:true,message:$t('dataModel.opcuaModel.CertificatePath'),whitespace:true}]}]" v-model="CertificatePath">
                                        </a-input>
                                      </a-form-item>
                                      <a-form-item :label="$t('dataModel.opcuaModel.CertificatePrivateKey')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                        <a-input v-decorator="['CertificatePrivateKey',{rules:[{required:true,message:$t('dataModel.opcuaModel.CertificatePrivateKey'),whitespace:true}]}]" v-model="CertificatePrivateKey">
                                        </a-input>
                                      </a-form-item>
                                    </div>
                                  </template>
                                </template>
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as opcuaApi from "@/api/services/OpcuaApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
export default defineLooseComponent({
  name: "OpcuaModelAdd",
  data: function(this: any) {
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
      fieldValue: 1
    };
  },
  mounted: function(this: any) {
    this.getConfigurationModel();
    this.$nextTick(function(this: any) {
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
    desc: function(this: any) {
      return this.$t("pageDesc");
    }
  },
  methods: {
    getConfigurationModel: function(this: any) {
      this.configurationModel = [];
      var componentInstance = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function(this: any, response?: any) {
        var resultRecord: any = {};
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
    GetDisplayPage: function(this: any, itemValue?: any) {
      var muidRecord: Record<string, any> = {
          muid: itemValue
        },
        componentInstanceSecondary = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function(this: any, responseSecondary?: any) {
        if (componentInstanceSecondary.displayPageList = [], responseSecondary.data.code == 0) {
          var layerValue = responseSecondary.data.layer;
          if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
            var resultRecordSecondary: any = {};
            resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
            resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
            resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
            resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
            componentInstanceSecondary.displayPageList.push(resultRecordSecondary);
          }
        }
      });
    },
    onSubmit: function(this: any, event?: any) {
      var componentInstanceTertiary = this;
      event.preventDefault();
      var componentInstanceQuaternary = this;
      this.form.validateFields(function(this: any, currentValue?: any) {
        if (!currentValue) {
          componentInstanceTertiary.messageShowLoad = true;
          var entityRecord: Record<string, any> = {
            name: componentInstanceTertiary.form.getFieldValue("name"),
            dec: componentInstanceTertiary.form.getFieldValue("dec"),
            configUid: componentInstanceTertiary.form.getFieldValue("configurationModel"),
            PageUUID: componentInstanceTertiary.form.getFieldValue("configurationPageUUID"),
            type: 3,
            gatherNumber: parseInt(componentInstanceTertiary.form.getFieldValue("gatherNumber")),
            OPCUAConnectType: parseInt(componentInstanceTertiary.form.getFieldValue("opcuaConnectType")),
            OPCUASecurityPolicies: parseInt(componentInstanceTertiary.form.getFieldValue("SecurityPolicy")),
            OPCUASecurityModes: parseInt(componentInstanceTertiary.form.getFieldValue("SecurityModes")),
            OPCUAAuthModes: parseInt(componentInstanceTertiary.form.getFieldValue("Authentication"))
          };
          entityRecord.OPCUAAuthModes == 2 ? (entityRecord.OPCUAConnectUserName = componentInstanceTertiary.form.getFieldValue("AuthenticationUser"), entityRecord.OPCUAConnectPassword = componentInstanceTertiary.form.getFieldValue("AuthenticationPassword")) : entityRecord.OPCUAAuthModes == 3 && (entityRecord.OPCUACertificatePath = componentInstanceTertiary.form.getFieldValue("CertificatePath"), entityRecord.OPCUAPrivateKeyPath = componentInstanceTertiary.form.getFieldValue("CertificatePrivateKey"));
          opcuaApi.opcuaModelAdd(entityRecord).then(function(this: any, responseTertiary?: any) {
            componentInstanceQuaternary.messageShowLoad = false;
            responseTertiary.data.code == 2002 && (componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("dataModel.modelAddSuccess"), 3), componentInstanceQuaternary.$router.push("/DeviceModel/OPCUAModel"));
          }).catch(function(this: any) {
            componentInstanceQuaternary.messageShowLoad = false;
            componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/OPCUAModel");
    },
    handleConnectionSelectChange: function(this: any, fieldValue?: any) {
      this.OPCUAConnectType = fieldValue;
    },
    handleSecurityModesChange: function(this: any, entryValue?: any) {
      this.SecurityModes = entryValue;
    },
    handleSecurityPolicyChange: function(this: any, dataValue?: any) {
      this.SecurityPolicy = dataValue;
    },
    handleAuthenticationChange: function(this: any, optionValue?: any) {
      this.Authentication = optionValue;
    }
  }
});
</script>
<style src="@/styles/views/protocol/OpcuaAdd.css"></style>
