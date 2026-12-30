<template>
<a-card>
  <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
    <a-form :form="form" @submit="onSubmit">
      <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
      </a-alert>
      <a-form-item :label="$t(&quot;dataModel.modelName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modelName&quot;),whitespace:true}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t(&quot;dataModel.modelDec&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-textarea autocomplete="autocomplete" v-decorator="[&quot;dec&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modelDec&quot;),whitespace:true}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :label="$t(&quot;device.deviceConfigurationModelName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-decorator="[&quot;configurationModel&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationModelName&quot;)}]}]" @select="GetDisplayPage">
        </a-select>
      </a-form-item>
      <a-form-item :label="$t(&quot;device.deviceConfigurationPageName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-decorator="[&quot;configurationPageUUID&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationPageName&quot;)}]}]">
        </a-select>
      </a-form-item>
      <a-form-item :label="$t(&quot;dataModel.gatherNumber&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input autocomplete="autocomplete" v-decorator="[&quot;gatherNumber&quot;,{rules:[{required:true,message:$t(&quot;dataModel.gatherNumber&quot;),whitespace:true}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t(&quot;dataModel.opcuaModel.connection&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select autocomplete="autocomplete" v-decorator="[&quot;opcuaConnectType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.connection&quot;),whitespace:true}]}]" @change="handleConnectionSelectChange">
          <a-select-option value="1">
            {{ $t("dataModel.opcuaModel.connectionTcp") }}</a-select-option>
            <a-select-option value="2">
              {{ $t("dataModel.opcuaModel.connectionHttps") }}</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item :label="$t(&quot;dataModel.opcuaModel.SecurityPolicy&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select autocomplete="autocomplete" v-decorator="[&quot;SecurityPolicy&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.SecurityPolicy&quot;),whitespace:true}]}]" @change="handleSecurityPolicyChange">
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
                <a-form-item :label="$t(&quot;dataModel.opcuaModel.SecurityModes&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <a-select autocomplete="autocomplete" v-decorator="[&quot;SecurityModes&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.SecurityModes&quot;),whitespace:true}]}]" @change="handleSecurityModesChange">
                    <a-select-option value="1">
                      {{ $t("dataModel.opcuaModel.SecurityModesNone") }}</a-select-option>
                      <a-select-option value="2">
                        {{ $t("dataModel.opcuaModel.SecurityModesSign") }}</a-select-option>
                        <a-select-option value="3">
                          {{ $t("dataModel.opcuaModel.SecurityModesSignAndEncrypt") }}</a-select-option>
                        </a-select>
                      </a-form-item>
                      <a-form-item :label="$t(&quot;dataModel.opcuaModel.Authentication&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                        <a-select autocomplete="autocomplete" v-decorator="[&quot;Authentication&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.Authentication&quot;),whitespace:true}]}]" @change="handleAuthenticationChange">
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
                                <a-form-item :label="$t(&quot;dataModel.opcuaModel.AuthenticationUser&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-input v-decorator="[&quot;AuthenticationUser&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.AuthenticationUser&quot;),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                                <a-form-item :label="$t(&quot;dataModel.opcuaModel.AuthenticationPassword&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-input v-decorator="[&quot;AuthenticationPassword&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.AuthenticationPassword&quot;),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                              </div>
                            </template>
                            <template v-else>
                              <template v-if="3==Authentication">
                                <div>
                                  <a-form-item :label="$t(&quot;dataModel.opcuaModel.CertificatePath&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                    <a-input v-model="CertificatePath" v-decorator="[&quot;CertificatePath&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.CertificatePath&quot;),whitespace:true}]}]">
                                    </a-input>
                                  </a-form-item>
                                  <a-form-item :label="$t(&quot;dataModel.opcuaModel.CertificatePrivateKey&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                    <a-input v-model="CertificatePrivateKey" v-decorator="[&quot;CertificatePrivateKey&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.CertificatePrivateKey&quot;),whitespace:true}]}]">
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
                                <a-button style="margin-left: 8px" @click="(event347) => (onBlackCLK())">
                                  {{ $t("dataModel.back") }}</a-button>
                                </a-form-item>
                              </a-form>
                            </a-spin>
                          </a-card>
</template>

<script>import * as module_266 from "@/api/services/52ae.js";
import * as module_267 from "@/api/services/8448.js";
import * as module_268 from "@/constants/modules/456a.js";
import * as module_270 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_8448 from "@/api/services/8448.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_5a35 from "@/constants/modules/5a35.js";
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
      var vm281 = this;
      module_268.p({
        DisplayType: 1
      }).then(function (param283) {
        var record284 = {};
        if (null != param283.data.list) {
          for (var local285 = 0; local285 < param283.data.list.length; local285++) {
            record284.name = param283.data.list[local285].name;
            record284.description = param283.data.list[local285].description;
            record284.uuid = param283.data.list[local285].displayUid;
            vm281.configurationModel.push(record284);
            record284 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param289) {
      var record290 = {
          muid: param289
        },
        vm291 = this;
      module_268.q(record290).then(function (param295) {
        if (vm291.displayPageList = [], param295.data.code == 0) {
          var local296 = param295.data.layer;
          if (!Array.isArray(local296)) local296 = [];
          if (local296.length > 0) for (var local297 = 0; local297 < local296.length; local297++) {
            var record298 = {};
            record298.label = local296[local297].PageName;
            record298.value = local296[local297].PageId;
            record298.pageType = local296[local297].PageType;
            record298.pageModelUuid = local296[local297].modelId;
            vm291.displayPageList.push(record298);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var vm303 = this,
        record304 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_266.c(record304).then(function (param307) {
        vm303.GetDisplayPage(param307.data.data.configUid);
        vm303.messageShowLoad = false;
        vm303.modbusConnectType = param307.data.data.modbusConnectType;
        vm303.form.setFieldsValue({
          name: param307.data.data.name,
          dec: param307.data.data.dec,
          configurationModel: param307.data.data.configUid,
          configurationPageUUID: param307.data.data.PageUUID,
          gatherNumber: String(param307.data.data.gatherNumber == null ? "" : param307.data.data.gatherNumber),
          opcuaConnectType: String(param307.data.data.OPCUAConnectType == null ? "" : param307.data.data.OPCUAConnectType),
          SecurityPolicy: String(param307.data.data.OPCUASecurityPolicies == null ? "" : param307.data.data.OPCUASecurityPolicies),
          SecurityModes: String(param307.data.data.OPCUASecurityModes == null ? "" : param307.data.data.OPCUASecurityModes),
          Authentication: String(param307.data.data.OPCUAAuthModes == null ? "" : param307.data.data.OPCUAAuthModes)
        });
        vm303.Authentication = param307.data.data.OPCUAAuthModes;
        setTimeout(function () {
          param307.data.data.OPCUAAuthModes == 2 ? vm303.form.setFieldsValue({
            AuthenticationUser: param307.data.data.OPCUAConnectUserName,
            AuthenticationPassword: param307.data.data.OPCUAConnectPassword
          }) : param307.data.data.OPCUAAuthModes == 3 && vm303.form.setFieldsValue({
            CertificatePath: param307.data.data.OPCUACertificatePath,
            CertificatePrivateKey: param307.data.data.OPCUAPrivateKeyPath
          });
        }, 500);
      });
    },
    onSubmit: function (param309) {
      var vm310 = this;
      param309.preventDefault();
      var vm311 = this;
      this.form.validateFields(function (param315) {
        if (!param315) {
          vm310.messageShowLoad = true;
          var record316 = {
            uuid: vm310.$route.params.uid,
            data: {
              name: vm310.form.getFieldValue("name"),
              dec: vm310.form.getFieldValue("dec"),
              configUid: vm310.form.getFieldValue("configurationModel"),
              PageUUID: vm310.form.getFieldValue("configurationPageUUID"),
              type: 3,
              gatherNumber: parseInt(vm310.form.getFieldValue("gatherNumber")),
              OPCUAConnectType: parseInt(vm310.form.getFieldValue("opcuaConnectType")),
              OPCUASecurityPolicies: parseInt(vm310.form.getFieldValue("SecurityPolicy")),
              OPCUASecurityModes: parseInt(vm310.form.getFieldValue("SecurityModes")),
              OPCUAAuthModes: parseInt(vm310.form.getFieldValue("Authentication"))
            }
          };
          record316.data.OPCUAAuthModes == 2 ? (record316.data.OPCUAConnectUserName = vm310.form.getFieldValue("AuthenticationUser"), record316.data.OPCUAConnectPassword = vm310.form.getFieldValue("AuthenticationPassword")) : record316.data.OPCUAAuthModes == 3 && (record316.data.OPCUACertificatePath = vm310.form.getFieldValue("CertificatePath"), record316.data.OPCUAPrivateKeyPath = vm310.form.getFieldValue("CertificatePrivateKey"));
          module_267.c(record316).then(function (param319) {
            vm311.messageShowLoad = false;
            param319.data.code == 200 ? vm311.$message.success(vm311.$t("dataModel.editSuccess"), 3) : vm311.$message.error(vm311.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            vm311.messageShowLoad = false;
            vm311.$message.error(vm311.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/OPCUAModel");
    },
    handleSelectChange: function (param321) {
      this.modbusConnectType = param321;
    },
    handleConnectionSelectChange: function (param323) {
      this.OPCUAConnectType = param323;
    },
    handleSecurityModesChange: function (param325) {
      this.SecurityModes = param325;
    },
    handleSecurityPolicyChange: function (param327) {
      this.SecurityPolicy = param327;
    },
    handleAuthenticationChange: function (param329) {
      this.Authentication = param329;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-79d1e12c.css"></style>
