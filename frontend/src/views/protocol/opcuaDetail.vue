<template>
<a-card>
  <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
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
                                </a-spin>
                              </a-card>
</template>

<script>import * as snmpApi from "@/api/services/snmpApi.js";
import * as opcuaApi from "@/api/services/opcuaApi.js";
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
          configurationPageUUID: response3.data.data.PageUUID,
          gatherNumber: String(response3.data.data.gatherNumber == null ? "" : response3.data.data.gatherNumber),
          opcuaConnectType: String(response3.data.data.OPCUAConnectType == null ? "" : response3.data.data.OPCUAConnectType),
          SecurityPolicy: String(response3.data.data.OPCUASecurityPolicies == null ? "" : response3.data.data.OPCUASecurityPolicies),
          SecurityModes: String(response3.data.data.OPCUASecurityModes == null ? "" : response3.data.data.OPCUASecurityModes),
          Authentication: String(response3.data.data.OPCUAAuthModes == null ? "" : response3.data.data.OPCUAAuthModes)
        });
        componentInstance3.Authentication = response3.data.data.OPCUAAuthModes;
        setTimeout(function () {
          response3.data.data.OPCUAAuthModes == 2 ? componentInstance3.form.setFieldsValue({
            AuthenticationUser: response3.data.data.OPCUAConnectUserName,
            AuthenticationPassword: response3.data.data.OPCUAConnectPassword
          }) : response3.data.data.OPCUAAuthModes == 3 && componentInstance3.form.setFieldsValue({
            CertificatePath: response3.data.data.OPCUACertificatePath,
            CertificatePrivateKey: response3.data.data.OPCUAPrivateKeyPath
          });
        }, 500);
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
              type: 3,
              gatherNumber: parseInt(componentInstance4.form.getFieldValue("gatherNumber")),
              OPCUAConnectType: parseInt(componentInstance4.form.getFieldValue("opcuaConnectType")),
              OPCUASecurityPolicies: parseInt(componentInstance4.form.getFieldValue("SecurityPolicy")),
              OPCUASecurityModes: parseInt(componentInstance4.form.getFieldValue("SecurityModes")),
              OPCUAAuthModes: parseInt(componentInstance4.form.getFieldValue("Authentication"))
            }
          };
          uuidRecord2.data.OPCUAAuthModes == 2 ? (uuidRecord2.data.OPCUAConnectUserName = componentInstance4.form.getFieldValue("AuthenticationUser"), uuidRecord2.data.OPCUAConnectPassword = componentInstance4.form.getFieldValue("AuthenticationPassword")) : uuidRecord2.data.OPCUAAuthModes == 3 && (uuidRecord2.data.OPCUACertificatePath = componentInstance4.form.getFieldValue("CertificatePath"), uuidRecord2.data.OPCUAPrivateKeyPath = componentInstance4.form.getFieldValue("CertificatePrivateKey"));
          opcuaApi.opcuaModelEdit(uuidRecord2).then(function (response4) {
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
      this.$router.push("/DeviceModel/OPCUAModel");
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
<style>
.week-mode[data-v-24d983df]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-24d983df]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-24d983df]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-24d983df]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-24d983df]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-24d983df],.ant-select-dropdown-menu[data-v-24d983df],.ant-select-tree[data-v-24d983df]{-ms-overflow-style:none}.ant-cascader-menu[data-v-24d983df]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-24d983df]::-webkit-scrollbar,.ant-select-tree[data-v-24d983df]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-24d983df]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-24d983df]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-24d983df]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-24d983df]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-24d983df]::-webkit-scrollbar-track,.ant-select-tree[data-v-24d983df]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-24d983df]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-24d983df]::-webkit-scrollbar-button,.ant-select-tree[data-v-24d983df]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-24d983df]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-24d983df]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-24d983df]{pointer-events:none}#nprogress .bar[data-v-24d983df]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-24d983df]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-24d983df]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-24d983df]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-24d983df .4s linear infinite;animation:nprogress-spinner-24d983df .4s linear infinite}.nprogress-custom-parent[data-v-24d983df]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-24d983df],.nprogress-custom-parent #nprogress .spinner[data-v-24d983df]{position:absolute}@-webkit-keyframes nprogress-spinner-24d983df{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-24d983df{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search[data-v-24d983df]{margin-bottom:54px}.fold[data-v-24d983df]{width:calc(100% - 216px);display:inline-block}.operator[data-v-24d983df]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-24d983df]{width:100%}}.editable-row-operations a[data-v-24d983df]{margin-right:8px}.ant-table-tbody>tr>td[data-v-24d983df]{padding:1px 1px;overflow-wrap:break-word}.ant-form-item[data-v-24d983df]{margin-bottom:5px}
</style>
