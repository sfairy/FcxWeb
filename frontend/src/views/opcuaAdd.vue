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
<style>
/* 反编译自原项目编译样式 chunk-45eff2f4.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
}
.disabled,
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-0056d488.css */
.ant-form-item {
  margin-bottom: 5px;
}
</style>
