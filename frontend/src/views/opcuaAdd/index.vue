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
                                <a-button style="margin-left: 8px" @click="(event197) => (onBlackCLK())">
                                  {{ $t("dataModel.back") }}</a-button>
                                </a-form-item>
                              </a-form>
                            </a-card>
                          </a-spin>
</template>

<script>import * as module_126 from "@/api/services/8448.js";
import * as module_127 from "@/constants/modules/456a.js";
import * as module_129 from "@/utils/modules/2877.js";
import * as __inline_8448 from "@/api/services/8448.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_d67a from "@/constants/modules/d67a.js";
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
      var vm139 = this;
      module_127.p({
        DisplayType: 1
      }).then(function (param141) {
        var record142 = {};
        if (null != param141.data.list) {
          for (var local143 = 0; local143 < param141.data.list.length; local143++) {
            record142.name = param141.data.list[local143].name;
            record142.description = param141.data.list[local143].description;
            record142.uuid = param141.data.list[local143].displayUid;
            vm139.configurationModel.push(record142);
            record142 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param147) {
      var record148 = {
          muid: param147
        },
        vm149 = this;
      module_127.q(record148).then(function (param153) {
        if (vm149.displayPageList = [], param153.data.code == 0) {
          var local154 = param153.data.layer;
          if (local154.length > 0) for (var local155 = 0; local155 < local154.length; local155++) {
            var record156 = {};
            record156.label = local154[local155].PageName;
            record156.value = local154[local155].PageId;
            record156.pageType = local154[local155].PageType;
            record156.pageModelUuid = local154[local155].modelId;
            vm149.displayPageList.push(record156);
          }
        }
      });
    },
    onSubmit: function (param161) {
      var vm162 = this;
      param161.preventDefault();
      var vm163 = this;
      this.form.validateFields(function (param167) {
        if (!param167) {
          vm162.messageShowLoad = true;
          var record168 = {
            name: vm162.form.getFieldValue("name"),
            dec: vm162.form.getFieldValue("dec"),
            configUid: vm162.form.getFieldValue("configurationModel"),
            PageUUID: vm162.form.getFieldValue("configurationPageUUID"),
            type: 3,
            gatherNumber: parseInt(vm162.form.getFieldValue("gatherNumber")),
            OPCUAConnectType: parseInt(vm162.form.getFieldValue("opcuaConnectType")),
            OPCUASecurityPolicies: parseInt(vm162.form.getFieldValue("SecurityPolicy")),
            OPCUASecurityModes: parseInt(vm162.form.getFieldValue("SecurityModes")),
            OPCUAAuthModes: parseInt(vm162.form.getFieldValue("Authentication"))
          };
          record168.OPCUAAuthModes == 2 ? (record168.OPCUAConnectUserName = vm162.form.getFieldValue("AuthenticationUser"), record168.OPCUAConnectPassword = vm162.form.getFieldValue("AuthenticationPassword")) : record168.OPCUAAuthModes == 3 && (record168.OPCUACertificatePath = vm162.form.getFieldValue("CertificatePath"), record168.OPCUAPrivateKeyPath = vm162.form.getFieldValue("CertificatePrivateKey"));
          module_126.a(record168).then(function (param171) {
            vm163.messageShowLoad = false;
            param171.data.code == 2002 && (vm163.$message.success(vm163.$t("dataModel.modelAddSuccess"), 3), vm163.$router.push("/DeviceModel/OPCUAModel"));
          }).catch(function () {
            vm163.messageShowLoad = false;
            vm163.$message.error(vm163.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/OPCUAModel");
    },
    handleConnectionSelectChange: function (param173) {
      this.OPCUAConnectType = param173;
    },
    handleSecurityModesChange: function (param175) {
      this.SecurityModes = param175;
    },
    handleSecurityPolicyChange: function (param177) {
      this.SecurityPolicy = param177;
    },
    handleAuthenticationChange: function (param179) {
      this.Authentication = param179;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-45eff2f4.css"></style>
<style src="@/styles/chunks/chunk-0056d488.css"></style>
