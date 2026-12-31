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
import * as hj212Api from "@/api/services/Hj212Api";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "HJ212ModelDetail",
  data: function () {
    return {
      error: "",
      COMList: [],
      isCharge: true,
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
  components: {},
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
        componentInstanceTertiary.isCharge = false;
        setTimeout(function () {
          componentInstanceTertiary.isCharge = true;
          componentInstanceTertiary.form.setFieldsValue({
            name: responseTertiary.data.data.name,
            dec: responseTertiary.data.data.dec,
            configurationModel: responseTertiary.data.data.configUid,
            configurationPageUUID: responseTertiary.data.data.PageUUID
          });
        }, 200);
      });
    },
    onSubmit: function (event) {
      var componentInstanceQuaternary = this;
      event.preventDefault();
      var componentInstanceQuinary = this;
      this.form.validateFields(function (fieldValue) {
        if (!fieldValue) {
          componentInstanceQuaternary.messageShowLoad = true;
          var uuidRecordSecondary = {
            uuid: componentInstanceQuaternary.$route.params.uid,
            data: {
              name: componentInstanceQuaternary.form.getFieldValue("name"),
              dec: componentInstanceQuaternary.form.getFieldValue("dec"),
              configUid: componentInstanceQuaternary.form.getFieldValue("configurationModel"),
              PageUUID: componentInstanceQuaternary.form.getFieldValue("configurationPageUUID"),
              type: 470
            }
          };
          hj212Api.hj212ModelEdit(uuidRecordSecondary).then(function (responseQuaternary) {
            componentInstanceQuinary.messageShowLoad = false;
            responseQuaternary.data.code == 200 ? (componentInstanceQuinary.$router.push("/DeviceModel/HJ212Model"), componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.editSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            componentInstanceQuinary.messageShowLoad = false;
            componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/HJ212Model");
    }
  }
};</script>
<style>
.week-mode[data-v-09f8584b]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-09f8584b]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-09f8584b]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-09f8584b]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-09f8584b]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-09f8584b],.ant-select-dropdown-menu[data-v-09f8584b],.ant-select-tree[data-v-09f8584b]{-ms-overflow-style:none}.ant-cascader-menu[data-v-09f8584b]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-09f8584b]::-webkit-scrollbar,.ant-select-tree[data-v-09f8584b]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-09f8584b]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-09f8584b]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-09f8584b]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-09f8584b]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-09f8584b]::-webkit-scrollbar-track,.ant-select-tree[data-v-09f8584b]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-09f8584b]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-09f8584b]::-webkit-scrollbar-button,.ant-select-tree[data-v-09f8584b]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-09f8584b]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-09f8584b]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-09f8584b]{pointer-events:none}#nprogress .bar[data-v-09f8584b]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-09f8584b]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-09f8584b]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-09f8584b]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-09f8584b .4s linear infinite;animation:nprogress-spinner-09f8584b .4s linear infinite}.nprogress-custom-parent[data-v-09f8584b]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-09f8584b],.nprogress-custom-parent #nprogress .spinner[data-v-09f8584b]{position:absolute}@-webkit-keyframes nprogress-spinner-09f8584b{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-09f8584b{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search[data-v-09f8584b]{margin-bottom:54px}.fold[data-v-09f8584b]{width:calc(100% - 216px);display:inline-block}.operator[data-v-09f8584b]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-09f8584b]{width:100%}}.editable-row-operations a[data-v-09f8584b]{margin-right:8px}.ant-table-tbody>tr>td[data-v-09f8584b]{padding:1px 1px;overflow-wrap:break-word}.ant-form-item[data-v-09f8584b]{margin-bottom:5px}
</style>
