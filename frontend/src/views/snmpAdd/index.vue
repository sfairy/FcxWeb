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
      <a-form-item :label="$t('dataModel.Port')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input autocomplete="autocomplete" v-decorator="['port',{rules:[{required:true,message:$t('dataModel.Port'),whitespace:true,initialValue:162}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('dataModel.gatherNumber')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input autocomplete="autocomplete" v-decorator="['gatherNumber',{rules:[{required:true,message:$t('dataModel.gatherNumber'),whitespace:true}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('dataModel.snmpVersion')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select autocomplete="autocomplete" v-decorator="['version',{rules:[{required:true,message:$t('dataModel.snmpVersion'),whitespace:true}]}]" @change="handleSelectChange">
          <a-select-option value="1">
            V1</a-select-option>
            <a-select-option value="2">
              V2</a-select-option>
              <a-select-option value="3">
                V3</a-select-option>
              </a-select>
            </a-form-item>
            <template v-if="3!==version">
              <div>
                <a-form-item :label="$t('dataModel.snmpWriteComm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <a-input autocomplete="autocomplete" v-decorator="['writecomm',{rules:[{required:true,message:$t('dataModel.snmpWriteComm'),whitespace:true}]}]">
                  </a-input>
                </a-form-item>
                <a-form-item :label="$t('dataModel.snmpReadComm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <a-input autocomplete="autocomplete" v-decorator="['readcomm',{rules:[{required:true,message:$t('dataModel.snmpReadComm'),whitespace:true}]}]">
                  </a-input>
                </a-form-item>
              </div>
            </template>
            <template v-else>
            </template>
            <template v-if="3===version">
              <div>
                <a-form-item :label="$t('dataModel.snmpSecurityLevel')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <a-select autocomplete="autocomplete" v-decorator="['snmpSecurityLevel',{rules:[{required:true,message:$t('dataModel.snmpSecurityLevel'),whitespace:true}]}]" @change="securityLevelSelectChange">
                    <a-select-option value="1">
                      {{ $t("dataModel.snmpLevelNoAuthNoPrivacy") }}</a-select-option>
                      <a-select-option value="2">
                        {{ $t("dataModel.snmpLevelAuthNoPrivacy") }}</a-select-option>
                        <a-select-option value="3">
                          {{ $t("dataModel.snmpLevelAuthPrivacy") }}</a-select-option>
                        </a-select>
                      </a-form-item>
                      <template v-if="2==securityLevel||3==securityLevel">
                        <a-form-item :label="$t('dataModel.snmpUserName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                          <a-input autocomplete="autocomplete" v-decorator="['snmpUserName',{rules:[{required:true,message:$t('dataModel.snmpUserName'),whitespace:true}]}]">
                          </a-input>
                        </a-form-item>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="2==securityLevel||3==securityLevel">
                        <a-form-item :label="$t('dataModel.snmpAuthAlgorithm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                          <a-select autocomplete="autocomplete" v-decorator="['snmpAuthAlgorithm',{rules:[{required:true,message:$t('dataModel.snmpAuthAlgorithm'),whitespace:true}]}]">
                            <a-select-option value="1">
                              MD5</a-select-option>
                              <a-select-option value="2">
                                SHA</a-select-option>
                              </a-select>
                            </a-form-item>
                          </template>
                          <template v-else>
                          </template>
                          <template v-if="2==securityLevel||3==securityLevel">
                            <a-form-item :label="$t('dataModel.snmpUserPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                              <a-input autocomplete="autocomplete" v-decorator="['snmpUserPassword',{rules:[{required:true,message:$t('dataModel.snmpUserPassword'),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                          </template>
                          <template v-else>
                          </template>
                          <template v-if="3==securityLevel">
                            <a-form-item :label="$t('dataModel.snmpPrivacyAlgorithm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                              <a-select autocomplete="autocomplete" v-decorator="['snmpPrivacyAlgorithm',{rules:[{required:true,message:$t('dataModel.snmpPrivacyAlgorithm'),whitespace:true}]}]">
                                <a-select-option value="1">
                                  DES</a-select-option>
                                  <a-select-option value="2">
                                    AES</a-select-option>
                                    <a-select-option value="3">
                                      AES192</a-select-option>
                                      <a-select-option value="4">
                                        AES256</a-select-option>
                                      </a-select>
                                    </a-form-item>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <template v-if="3==securityLevel">
                                    <a-form-item :label="$t('dataModel.snmpPrivacyPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                      <a-input autocomplete="autocomplete" v-decorator="['snmpPrivacyPassword',{rules:[{required:true,message:$t('dataModel.snmpPrivacyPassword'),whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </template>
                                  <template v-else>
                                  </template>
                                </div>
                              </template>
                              <template v-else>
                              </template>
                              <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
                                <a-button type="primary" htmlType="submit">
                                  {{ $t("dataModel.add") }}</a-button>
                                  <a-button style="margin-left: 8px" @click="(event223) => (onBlackCLK())">
                                    {{ $t("dataModel.back") }}</a-button>
                                  </a-form-item>
                                </a-form>
                              </a-card>
                            </a-spin>
</template>

<script>import * as module_162 from "@/api/services/52ae.js";
import * as module_163 from "@/constants/modules/456a.js";
import * as module_165 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_157d from "@/constants/modules/157d.js";
export default {
  name: "BasicForm",
  data: function () {
    return {
      error: "",
      messageShowLoad: false,
      configurationModel: [],
      displayPageList: [],
      form: this.$form.createForm(this),
      version: 1,
      securityLevel: 1,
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
      var vm175 = this;
      module_163.p({
        DisplayType: 1
      }).then(function (param177) {
        var record178 = {};
        if (null != param177.data.list) {
          for (var local179 = 0; local179 < param177.data.list.length; local179++) {
            record178.name = param177.data.list[local179].name;
            record178.description = param177.data.list[local179].description;
            record178.uuid = param177.data.list[local179].displayUid;
            vm175.configurationModel.push(record178);
            record178 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param183) {
      var record184 = {
          muid: param183
        },
        vm185 = this;
      module_163.q(record184).then(function (param189) {
        if (vm185.displayPageList = [], param189.data.code == 0) {
          var local190 = param189.data.layer;
          if (local190.length > 0) for (var local191 = 0; local191 < local190.length; local191++) {
            var record192 = {};
            record192.label = local190[local191].PageName;
            record192.value = local190[local191].PageId;
            record192.pageType = local190[local191].PageType;
            record192.pageModelUuid = local190[local191].modelId;
            vm185.displayPageList.push(record192);
          }
        }
      });
    },
    onSubmit: function (param197) {
      var vm198 = this;
      param197.preventDefault();
      this.form.validateFields(function (param201) {
        if (!param201) {
          vm198.messageShowLoad = true;
          var record202 = {
            name: vm198.form.getFieldValue("name"),
            dec: vm198.form.getFieldValue("dec"),
            configUid: vm198.form.getFieldValue("configurationModel"),
            PageUUID: vm198.form.getFieldValue("configurationPageUUID"),
            type: 1,
            port: parseInt(vm198.form.getFieldValue("port")),
            version: parseInt(vm198.form.getFieldValue("version")),
            writecomm: vm198.form.getFieldValue("writecomm"),
            readcomm: vm198.form.getFieldValue("readcomm"),
            gatherNumber: parseInt(vm198.form.getFieldValue("gatherNumber")),
            snmpUserName: vm198.form.getFieldValue("snmpUserName"),
            snmpSecurityLevel: parseInt(vm198.form.getFieldValue("snmpSecurityLevel")),
            snmpAuthAlgorithm: parseInt(vm198.form.getFieldValue("snmpAuthAlgorithm")),
            snmpUserPassword: vm198.form.getFieldValue("snmpUserPassword"),
            snmpPrivacyAlgorithm: parseInt(vm198.form.getFieldValue("snmpPrivacyAlgorithm")),
            snmpPrivacyPassword: vm198.form.getFieldValue("snmpPrivacyPassword")
          };
          module_162.e(record202).then(vm198.afterLogin);
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SnmpModel");
    },
    afterLogin: function (param205) {
      this.messageShowLoad = false;
      param205.data.code == 2002 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.$router.push("/DeviceModel/SnmpModel")) : param205.data.code == 2001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    },
    handleSelectChange: function (param207) {
      this.version = parseInt(param207);
    },
    securityLevelSelectChange: function (param209) {
      this.securityLevel = parseInt(param209);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-2f1178a7.css"></style>
<style src="@/styles/chunks/chunk-5649a8d4.css"></style>
