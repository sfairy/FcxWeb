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
import * as modbusApi from "@/api/services/ModbusApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "ModbusModelImport",
  data: function () {
    return {
      error: "",
      COMList: [],
      configurationModel: [],
      displayPageList: [],
      BaudList: ["1200", "2400", "4800", "9600", "19200", "38400", "115200"],
      SerialDataBitList: ["5", "6", "7", "8"],
      SerialStopBitList: ["1", "2", "1.5"],
      SerialFlowList: ["None", "XOn/XOff", "RTS/CTS"],
      ModbusSerialMode: ["RTU", "ASCII"],
      ModbusTCPMode: ["RTU", "ASCII", "TCP/IP"],
      SerialVerifyList: ["None", "Even", "Odd"],
      modbusConnectType: "Serial",
      messageShowLoad: false,
      form: this.$form.createForm(this)
    };
  },
  activated: function () {
    this.getSingleModelDetail();
  },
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
        setTimeout(function () {
          componentInstanceTertiary.form.setFieldsValue({
            name: responseTertiary.data.data.name,
            dec: responseTertiary.data.data.dec,
            timeout: String(responseTertiary.data.data.DLT645Timeout == null ? "" : responseTertiary.data.data.DLT645Timeout),
            configurationModel: responseTertiary.data.data.configUid,
            configurationPageUUID: responseTertiary.data.data.PageUUID
          });
        }, 300);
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
              type: 40,
              gatherNumber: 0,
              configUid: componentInstanceQuaternary.form.getFieldValue("configurationModel"),
              PageUUID: componentInstanceQuaternary.form.getFieldValue("configurationPageUUID")
            }
          };
          modbusApi.modbusModelEdit(uuidRecordSecondary).then(function (responseQuaternary) {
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
      this.$router.push("/DeviceModel/IEC104Model");
    },
    handleSelectChange: function (fieldValue) {
      this.modbusConnectType = fieldValue;
    }
  }
};</script>
<style>
.week-mode[data-v-6e9a165c]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-6e9a165c]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-6e9a165c]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-6e9a165c]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-6e9a165c]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-6e9a165c],.ant-select-dropdown-menu[data-v-6e9a165c],.ant-select-tree[data-v-6e9a165c]{-ms-overflow-style:none}.ant-cascader-menu[data-v-6e9a165c]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-6e9a165c]::-webkit-scrollbar,.ant-select-tree[data-v-6e9a165c]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-6e9a165c]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-6e9a165c]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-6e9a165c]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-6e9a165c]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-6e9a165c]::-webkit-scrollbar-track,.ant-select-tree[data-v-6e9a165c]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-6e9a165c]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-6e9a165c]::-webkit-scrollbar-button,.ant-select-tree[data-v-6e9a165c]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-6e9a165c]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-6e9a165c]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-6e9a165c]{pointer-events:none}#nprogress .bar[data-v-6e9a165c]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-6e9a165c]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-6e9a165c]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-6e9a165c]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-6e9a165c .4s linear infinite;animation:nprogress-spinner-6e9a165c .4s linear infinite}.nprogress-custom-parent[data-v-6e9a165c]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-6e9a165c],.nprogress-custom-parent #nprogress .spinner[data-v-6e9a165c]{position:absolute}@-webkit-keyframes nprogress-spinner-6e9a165c{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-6e9a165c{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search[data-v-6e9a165c]{margin-bottom:54px}.fold[data-v-6e9a165c]{width:calc(100% - 216px);display:inline-block}.operator[data-v-6e9a165c]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-6e9a165c]{width:100%}}.editable-row-operations a[data-v-6e9a165c]{margin-right:8px}.ant-table-tbody>tr>td[data-v-6e9a165c]{padding:1px 1px;overflow-wrap:break-word}.ant-form-item[data-v-6e9a165c]{margin-bottom:5px}
</style>
