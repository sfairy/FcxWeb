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
                <template v-if="3===version">
                  <div>
                    <a-form-item :label="$t('dataModel.snmpSecurityLevel')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select autocomplete="autocomplete" v-decorator="['snmpSecurityLevel',{rules:[{required:true,message:$t('dataModel.snmpSecurityLevel'),whitespace:true}]}]" @change="securityLevelSelectChange">
                        <a-select-option value="1">
                          {{ $t('dataModel.snmpLevelNoAuthNoPrivacy') }}</a-select-option>
                          <a-select-option value="2">
                            {{ $t('dataModel.snmpLevelAuthNoPrivacy') }}</a-select-option>
                            <a-select-option value="3">
                              {{ $t('dataModel.snmpLevelAuthPrivacy') }}</a-select-option>
                            </a-select>
                          </a-form-item>
                          <template v-if="2==securityLevel||3==securityLevel">
                            <a-form-item :label="$t('dataModel.snmpUserName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                              <a-input autocomplete="autocomplete" v-decorator="['snmpUserName',{rules:[{required:true,message:$t('dataModel.snmpUserName'),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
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
                              <template v-if="2==securityLevel||3==securityLevel">
                                <a-form-item :label="$t('dataModel.snmpUserPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-input autocomplete="autocomplete" v-decorator="['snmpUserPassword',{rules:[{required:true,message:$t('dataModel.snmpUserPassword'),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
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
                                      <template v-if="3==securityLevel">
                                        <a-form-item :label="$t('dataModel.snmpPrivacyPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                          <a-input autocomplete="autocomplete" v-decorator="['snmpPrivacyPassword',{rules:[{required:true,message:$t('dataModel.snmpPrivacyPassword'),whitespace:true}]}]">
                                          </a-input>
                                        </a-form-item>
                                      </template>
                                    </div>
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
import * as snmpApi from "@/api/services/SnmpApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
export default defineLooseComponent({
  name: "BasicForm",
  data: function(this: any) {
    return {
      error: "",
      messageShowLoad: false,
      configurationModel: [],
      displayPageList: [],
      form: this.$form.createForm(this),
      version: 1,
      securityLevel: 1,
      fieldValue: 1
    };
  },
  mounted: function(this: any) {
    this.getConfigurationModel();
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
      this.form.validateFields(function(this: any, currentValue?: any) {
        if (!currentValue) {
          componentInstanceTertiary.messageShowLoad = true;
          var entityRecord: Record<string, any> = {
            name: componentInstanceTertiary.form.getFieldValue("name"),
            dec: componentInstanceTertiary.form.getFieldValue("dec"),
            configUid: componentInstanceTertiary.form.getFieldValue("configurationModel"),
            PageUUID: componentInstanceTertiary.form.getFieldValue("configurationPageUUID"),
            type: 1,
            port: parseInt(componentInstanceTertiary.form.getFieldValue("port")),
            version: parseInt(componentInstanceTertiary.form.getFieldValue("version")),
            writecomm: componentInstanceTertiary.form.getFieldValue("writecomm"),
            readcomm: componentInstanceTertiary.form.getFieldValue("readcomm"),
            gatherNumber: parseInt(componentInstanceTertiary.form.getFieldValue("gatherNumber")),
            snmpUserName: componentInstanceTertiary.form.getFieldValue("snmpUserName"),
            snmpSecurityLevel: parseInt(componentInstanceTertiary.form.getFieldValue("snmpSecurityLevel")),
            snmpAuthAlgorithm: parseInt(componentInstanceTertiary.form.getFieldValue("snmpAuthAlgorithm")),
            snmpUserPassword: componentInstanceTertiary.form.getFieldValue("snmpUserPassword"),
            snmpPrivacyAlgorithm: parseInt(componentInstanceTertiary.form.getFieldValue("snmpPrivacyAlgorithm")),
            snmpPrivacyPassword: componentInstanceTertiary.form.getFieldValue("snmpPrivacyPassword")
          };
          snmpApi.snmpmodeladd(entityRecord).then(componentInstanceTertiary.afterLogin);
        }
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/SnmpModel");
    },
    afterLogin: function(this: any, responseTertiary?: any) {
      this.messageShowLoad = false;
      responseTertiary.data.code == 2002 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.$router.push("/DeviceModel/SnmpModel")) : responseTertiary.data.code == 2001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    },
    handleSelectChange: function(this: any, fieldValue?: any) {
      this.version = parseInt(fieldValue);
    },
    securityLevelSelectChange: function(this: any, entryValue?: any) {
      this.securityLevel = parseInt(entryValue);
    }
  }
});
</script>
<style src="@/styles/views/protocol/SnmpAdd.css"></style>
