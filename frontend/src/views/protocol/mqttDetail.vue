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
          <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
            <span slot="label">
              {{ $t('dataModel.Mqtt.setContent') }}
              <a-tooltip :title="$t('dataModel.Mqtt.setContentSm')">
                <a-icon type="question-circle-o">
                </a-icon>
              </a-tooltip>
            </span>
            <template v-if="isCharge">
              <code-editor :value="CodeContent" language="javascript" @input="changeTextarea">
              </code-editor>
            </template>
          </a-form-item>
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
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as mqttApi from "@/api/services/mqttApi.js";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "MqttModelDetail",
  data: function () {
    return {
      error: "",
      COMList: [],
      isCharge: true,
      CodeContent: "{\n\t\"rrr\": \"{{.Identifier}}\",\n\t\"SetValue\": {{.SetValue}},\n\t\"ID\":\"{{.ClientID}}\"\n}",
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
  components: {
    codeEditor: CommonEditorComponent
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
    changeTextarea: function (itemValue) {
      this.CodeContent = itemValue;
    },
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
    GetDisplayPage: function (currentValue) {
      var muidRecord = {
          muid: currentValue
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
        componentInstance3.isCharge = false;
        componentInstance3.CodeContent = response3.data.data.MqttSetDataFormat;
        setTimeout(function () {
          componentInstance3.isCharge = true;
          componentInstance3.form.setFieldsValue({
            name: response3.data.data.name,
            dec: response3.data.data.dec,
            configurationModel: response3.data.data.configUid,
            configurationPageUUID: response3.data.data.PageUUID
          });
        }, 200);
      });
    },
    onSubmit: function (event) {
      var componentInstance4 = this;
      event.preventDefault();
      var componentInstance5 = this;
      this.form.validateFields(function (fieldValue) {
        if (!fieldValue) {
          if (componentInstance4.CodeContent.length == 0) return void componentInstance5.$message.error(componentInstance5.$t("dataModel.Mqtt.setContentLength"), 3);
          componentInstance4.messageShowLoad = true;
          var uuidRecord2 = {
            uuid: componentInstance4.$route.params.uid,
            data: {
              name: componentInstance4.form.getFieldValue("name"),
              dec: componentInstance4.form.getFieldValue("dec"),
              configUid: componentInstance4.form.getFieldValue("configurationModel"),
              PageUUID: componentInstance4.form.getFieldValue("configurationPageUUID"),
              MqttSetDataFormat: componentInstance4.CodeContent,
              type: 20
            }
          };
          mqttApi.mqttModelEdit(uuidRecord2).then(function (response4) {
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
      this.$router.push("/DeviceModel/MqttModel");
    }
  }
};</script>
<style>
.week-mode[data-v-4c0d1130]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-4c0d1130]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-4c0d1130],.ant-select-dropdown-menu[data-v-4c0d1130],.ant-select-tree[data-v-4c0d1130]{-ms-overflow-style:none}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-track,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-button,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-4c0d1130]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-4c0d1130]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-4c0d1130]{pointer-events:none}#nprogress .bar[data-v-4c0d1130]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-4c0d1130]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-4c0d1130]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-4c0d1130]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-4c0d1130 .4s linear infinite;animation:nprogress-spinner-4c0d1130 .4s linear infinite}.nprogress-custom-parent[data-v-4c0d1130]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-4c0d1130],.nprogress-custom-parent #nprogress .spinner[data-v-4c0d1130]{position:absolute}@-webkit-keyframes nprogress-spinner-4c0d1130{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-4c0d1130{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.common-editor[data-v-4c0d1130]{width:100%;height:100%}.common-editor .CodeMirror[data-v-4c0d1130]{direction:ltr;line-height:20px;width:100%;height:100%}.common-editor .CodeMirror-hints[data-v-4c0d1130]{z-index:9999!important}.common-editor .custom-class .CodeMirror[data-v-4c0d1130]{width:100%}.CodeMirror-hints[data-v-4c0d1130]{z-index:1000}.week-mode[data-v-66e0eeb4]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-66e0eeb4]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-66e0eeb4]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-66e0eeb4]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-66e0eeb4]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-66e0eeb4],.ant-select-dropdown-menu[data-v-66e0eeb4],.ant-select-tree[data-v-66e0eeb4]{-ms-overflow-style:none}.ant-cascader-menu[data-v-66e0eeb4]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-66e0eeb4]::-webkit-scrollbar,.ant-select-tree[data-v-66e0eeb4]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-66e0eeb4]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-66e0eeb4]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-66e0eeb4]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-66e0eeb4]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-66e0eeb4]::-webkit-scrollbar-track,.ant-select-tree[data-v-66e0eeb4]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-66e0eeb4]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-66e0eeb4]::-webkit-scrollbar-button,.ant-select-tree[data-v-66e0eeb4]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-66e0eeb4]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-66e0eeb4]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-66e0eeb4]{pointer-events:none}#nprogress .bar[data-v-66e0eeb4]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-66e0eeb4]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-66e0eeb4]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-66e0eeb4]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-66e0eeb4 .4s linear infinite;animation:nprogress-spinner-66e0eeb4 .4s linear infinite}.nprogress-custom-parent[data-v-66e0eeb4]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-66e0eeb4],.nprogress-custom-parent #nprogress .spinner[data-v-66e0eeb4]{position:absolute}@-webkit-keyframes nprogress-spinner-66e0eeb4{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-66e0eeb4{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search[data-v-66e0eeb4]{margin-bottom:54px}.fold[data-v-66e0eeb4]{width:calc(100% - 216px);display:inline-block}.operator[data-v-66e0eeb4]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-66e0eeb4]{width:100%}}.editable-row-operations a[data-v-66e0eeb4]{margin-right:8px}.ant-table-tbody>tr>td[data-v-66e0eeb4]{padding:1px 1px;overflow-wrap:break-word}.ant-form-item[data-v-66e0eeb4]{margin-bottom:5px}
</style>
