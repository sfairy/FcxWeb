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

<script>import * as snmpApi from "@/api/services/SnmpApi";
import * as opcuaApi from "@/api/services/OpcuaApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
        componentInstanceSecondary = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function (responseSecondary) {
        if (componentInstanceSecondary.displayPageList = [], responseSecondary.data.code == 0) {
          var layerValue = responseSecondary.data.layer;
          if (!Array.isArray(layerValue)) layerValue = [];
          if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
            var resultRecordSecondary = {};
            resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
            resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
            resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
            resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
            componentInstanceSecondary.displayPageList.push(resultRecordSecondary);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var componentInstanceTertiary = this,
        uuidRecord = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      snmpApi.snmpmodelget(uuidRecord).then(function (responseTertiary) {
        componentInstanceTertiary.GetDisplayPage(responseTertiary.data.data.configUid);
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.modbusConnectType = responseTertiary.data.data.modbusConnectType;
        componentInstanceTertiary.form.setFieldsValue({
          name: responseTertiary.data.data.name,
          dec: responseTertiary.data.data.dec,
          configurationModel: responseTertiary.data.data.configUid,
          configurationPageUUID: responseTertiary.data.data.PageUUID,
          gatherNumber: String(responseTertiary.data.data.gatherNumber == null ? "" : responseTertiary.data.data.gatherNumber),
          opcuaConnectType: String(responseTertiary.data.data.OPCUAConnectType == null ? "" : responseTertiary.data.data.OPCUAConnectType),
          SecurityPolicy: String(responseTertiary.data.data.OPCUASecurityPolicies == null ? "" : responseTertiary.data.data.OPCUASecurityPolicies),
          SecurityModes: String(responseTertiary.data.data.OPCUASecurityModes == null ? "" : responseTertiary.data.data.OPCUASecurityModes),
          Authentication: String(responseTertiary.data.data.OPCUAAuthModes == null ? "" : responseTertiary.data.data.OPCUAAuthModes)
        });
        componentInstanceTertiary.Authentication = responseTertiary.data.data.OPCUAAuthModes;
        setTimeout(function () {
          responseTertiary.data.data.OPCUAAuthModes == 2 ? componentInstanceTertiary.form.setFieldsValue({
            AuthenticationUser: responseTertiary.data.data.OPCUAConnectUserName,
            AuthenticationPassword: responseTertiary.data.data.OPCUAConnectPassword
          }) : responseTertiary.data.data.OPCUAAuthModes == 3 && componentInstanceTertiary.form.setFieldsValue({
            CertificatePath: responseTertiary.data.data.OPCUACertificatePath,
            CertificatePrivateKey: responseTertiary.data.data.OPCUAPrivateKeyPath
          });
        }, 500);
      });
    },
    onSubmit: function (event) {
      var componentInstanceQuaternary = this;
      event.preventDefault();
      var componentInstanceQuinary = this;
      this.form.validateFields(function (currentValue) {
        if (!currentValue) {
          componentInstanceQuaternary.messageShowLoad = true;
          var uuidRecordSecondary = {
            uuid: componentInstanceQuaternary.$route.params.uid,
            data: {
              name: componentInstanceQuaternary.form.getFieldValue("name"),
              dec: componentInstanceQuaternary.form.getFieldValue("dec"),
              configUid: componentInstanceQuaternary.form.getFieldValue("configurationModel"),
              PageUUID: componentInstanceQuaternary.form.getFieldValue("configurationPageUUID"),
              type: 3,
              gatherNumber: parseInt(componentInstanceQuaternary.form.getFieldValue("gatherNumber")),
              OPCUAConnectType: parseInt(componentInstanceQuaternary.form.getFieldValue("opcuaConnectType")),
              OPCUASecurityPolicies: parseInt(componentInstanceQuaternary.form.getFieldValue("SecurityPolicy")),
              OPCUASecurityModes: parseInt(componentInstanceQuaternary.form.getFieldValue("SecurityModes")),
              OPCUAAuthModes: parseInt(componentInstanceQuaternary.form.getFieldValue("Authentication"))
            }
          };
          uuidRecordSecondary.data.OPCUAAuthModes == 2 ? (uuidRecordSecondary.data.OPCUAConnectUserName = componentInstanceQuaternary.form.getFieldValue("AuthenticationUser"), uuidRecordSecondary.data.OPCUAConnectPassword = componentInstanceQuaternary.form.getFieldValue("AuthenticationPassword")) : uuidRecordSecondary.data.OPCUAAuthModes == 3 && (uuidRecordSecondary.data.OPCUACertificatePath = componentInstanceQuaternary.form.getFieldValue("CertificatePath"), uuidRecordSecondary.data.OPCUAPrivateKeyPath = componentInstanceQuaternary.form.getFieldValue("CertificatePrivateKey"));
          opcuaApi.opcuaModelEdit(uuidRecordSecondary).then(function (responseQuaternary) {
            componentInstanceQuinary.messageShowLoad = false;
            responseQuaternary.data.code == 200 ? componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.editSuccess"), 3) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            componentInstanceQuinary.messageShowLoad = false;
            componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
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
