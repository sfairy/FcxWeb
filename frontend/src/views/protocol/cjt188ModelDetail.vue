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
          <a-form-item :label="$t('dataModel.modbusModel.connection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select autocomplete="autocomplete" v-decorator="['modbusConnectType',{rules:[{required:true,message:$t('dataModel.modbusModel.connection'),whitespace:true}]}]" @change="handleSelectChange">
              <a-select-option value="Serial">
                {{ $t('dataModel.modbusModel.SerialConnection') }}</a-select-option>
                <a-select-option value="TCPClient">
                  {{ $t('dataModel.modbusModel.TCPClientConnection') }}</a-select-option>
                  <a-select-option value="TCPServer">
                    {{ $t('dataModel.modbusModel.TCPServerConnection') }}</a-select-option>
                  </a-select>
                </a-form-item>
                <a-form-item :label="$t('dataModel.TimeOut')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <a-input v-decorator="['timeout',{rules:[{required:true,message:$t('dataModel.TimeOut'),whitespace:true,initialValue:'1000'}]}]">
                  </a-input>
                </a-form-item>
                <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <span slot="label">
                    {{ $t('dataModel.DataFormat') }}
                    <a-tooltip :title="$t('dataModel.DataFormatTips')">
                      <a-icon type="question-circle-o">
                      </a-icon>
                    </a-tooltip>
                  </span>
                  <a-select autocomplete="autocomplete" v-decorator="['DataFormat',{rules:[{required:true,message:$t('dataModel.DataFormat'),whitespace:true}]}]">
                    <a-select-option value="BigEndian">
                      {{ $t('dataModel.DataFormatBigEndian') }}</a-select-option>
                      <a-select-option value="LittleEndian">
                        {{ $t('dataModel.DataFormatLittleEndian') }}</a-select-option>
                      </a-select>
                    </a-form-item>
                    <template v-if="'Serial'==modbusConnectType">
                      <div>
                        <a-form-item :label="$t('dataModel.modbusModel.SerialConnection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                          <a-select v-decorator="['SerialPort',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialConnection'),whitespace:true}]}]">
                            <template v-for="item in COMList">
                              <a-select-option :value="item" :key="item">
                                {{ item }}</a-select-option>
                              </template>
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t('dataModel.modbusModel.SerialBaud')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                            <a-select v-decorator="['SerialPortBaud',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialBaud'),whitespace:true}]}]">
                              <template v-for="item in BaudList">
                                <a-select-option :value="item" :key="item">
                                  {{ item }}</a-select-option>
                                </template>
                              </a-select>
                            </a-form-item>
                            <a-form-item :label="$t('dataModel.modbusModel.SerialPortDataBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                              <a-select v-decorator="['SerialPortDataBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortDataBit'),whitespace:true}]}]">
                                <template v-for="item in SerialDataBitList">
                                  <a-select-option :value="item" :key="item">
                                    {{ item }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t('dataModel.modbusModel.SerialPortVerifyBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-select v-decorator="['SerialPortVerifyBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortVerifyBit'),whitespace:true}]}]">
                                  <template v-for="item in SerialVerifyList">
                                    <a-select-option :value="item" :key="item">
                                      {{ item }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                                <a-form-item :label="$t('dataModel.modbusModel.SerialPortStopBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-select v-decorator="['SerialPortStopBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortStopBit'),whitespace:true}]}]">
                                    <template v-for="item in SerialStopBitList">
                                      <a-select-option :value="item" :key="item">
                                        {{ item }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                  <a-form-item :label="$t('dataModel.modbusModel.SerialPortFlow')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                    <a-select v-decorator="['SerialPortFlow',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortFlow'),whitespace:true}]}]">
                                      <template v-for="item in SerialFlowList">
                                        <a-select-option :value="item" :key="item">
                                          {{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </div>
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
import * as modbusApi from "@/api/services/modbusApi.js";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    this.getCommList();
  },
  mounted: function () {
    this.getConfigurationModel();
    this.getCommList();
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
    getCommList: function () {
      var componentInstance3 = this;
      modbusApi.comlist().then(function (response3) {
        componentInstance3.COMList = response3.data;
        componentInstance3.getSingleModelDetail();
      });
    },
    getSingleModelDetail: function () {
      var componentInstance4 = this,
        uuidRecord = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      snmpApi.snmpmodelget(uuidRecord).then(function (response4) {
        componentInstance4.GetDisplayPage(response4.data.data.configUid);
        componentInstance4.messageShowLoad = false;
        componentInstance4.modbusConnectType = response4.data.data.CJT188ConnectType;
        setTimeout(function () {
          componentInstance4.form.setFieldsValue({
            name: response4.data.data.name,
            dec: response4.data.data.dec,
            timeout: String(response4.data.data.CJT188Timeout == null ? "" : response4.data.data.CJT188Timeout),
            DataFormat: response4.data.data.CJT188DataFormat,
            configurationModel: response4.data.data.configUid,
            configurationPageUUID: response4.data.data.PageUUID,
            modbusConnectType: response4.data.data.CJT188ConnectType
          });
          "Serial" == componentInstance4.modbusConnectType ? componentInstance4.form.setFieldsValue({
            ModbusType: response4.data.data.CJT188ConnectMode,
            SerialPort: response4.data.data.CJT188ConnectCOMName,
            SerialPortBaud: String(response4.data.data.CJT188SerialBaud == null ? "" : response4.data.data.CJT188SerialBaud),
            SerialPortDataBit: String(response4.data.data.CJT188SerialBits == null ? "" : response4.data.data.CJT188SerialBits),
            SerialPortVerifyBit: response4.data.data.CJT188SerialParity,
            SerialPortStopBit: response4.data.data.CJT188SerialStopBits,
            SerialPortFlow: response4.data.data.CJT188SerialFlow
          }) : componentInstance4.form.setFieldsValue({
            IpAddress: response4.data.data.CJT188TCPClientIpaddress,
            Port: String(response4.data.data.port == null ? "" : response4.data.data.port),
            ModbusType: response4.data.data.CJT188ConnectMode
          });
        }, 300);
      });
    },
    onSubmit: function (event) {
      var componentInstance5 = this;
      event.preventDefault();
      var componentInstance6 = this;
      this.form.validateFields(function (currentValue) {
        if (!currentValue) {
          componentInstance5.messageShowLoad = true;
          var uuidRecord2 = {
            uuid: componentInstance5.$route.params.uid,
            data: {
              name: componentInstance5.form.getFieldValue("name"),
              dec: componentInstance5.form.getFieldValue("dec"),
              type: 490,
              gatherNumber: 0,
              port: parseInt(componentInstance5.form.getFieldValue("Port")),
              CJT188Timeout: parseInt(componentInstance5.form.getFieldValue("timeout")),
              CJT188DataFormat: componentInstance5.form.getFieldValue("DataFormat"),
              configUid: componentInstance5.form.getFieldValue("configurationModel"),
              PageUUID: componentInstance5.form.getFieldValue("configurationPageUUID"),
              CJT188TCPClientIpaddress: componentInstance5.form.getFieldValue("IpAddress"),
              CJT188ConnectType: componentInstance5.form.getFieldValue("modbusConnectType"),
              CJT188ConnectMode: componentInstance5.form.getFieldValue("ModbusType"),
              CJT188ConnectCOMName: componentInstance5.form.getFieldValue("SerialPort"),
              CJT188SerialBaud: parseInt(componentInstance5.form.getFieldValue("SerialPortBaud")),
              CJT188SerialBits: parseInt(componentInstance5.form.getFieldValue("SerialPortDataBit")),
              CJT188SerialParity: componentInstance5.form.getFieldValue("SerialPortVerifyBit"),
              CJT188SerialStopBits: componentInstance5.form.getFieldValue("SerialPortStopBit"),
              CJT188SerialFlow: componentInstance5.form.getFieldValue("SerialPortFlow")
            }
          };
          modbusApi.modbusModelEdit(uuidRecord2).then(function (response5) {
            componentInstance6.messageShowLoad = false;
            response5.data.code == 200 ? componentInstance6.$message.success(componentInstance6.$t("dataModel.editSuccess"), 3) : componentInstance6.$message.error(componentInstance6.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            componentInstance6.messageShowLoad = false;
            componentInstance6.$message.error(componentInstance6.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/CJT188Model");
    },
    handleSelectChange: function (fieldValue) {
      this.modbusConnectType = fieldValue;
    }
  }
};</script>
<style>
.week-mode[data-v-3d747918]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-3d747918]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-3d747918]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-3d747918]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-3d747918]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-3d747918],.ant-select-dropdown-menu[data-v-3d747918],.ant-select-tree[data-v-3d747918]{-ms-overflow-style:none}.ant-cascader-menu[data-v-3d747918]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-3d747918]::-webkit-scrollbar,.ant-select-tree[data-v-3d747918]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-3d747918]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-3d747918]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-3d747918]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-3d747918]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-3d747918]::-webkit-scrollbar-track,.ant-select-tree[data-v-3d747918]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-3d747918]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-3d747918]::-webkit-scrollbar-button,.ant-select-tree[data-v-3d747918]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-3d747918]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-3d747918]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-3d747918]{pointer-events:none}#nprogress .bar[data-v-3d747918]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-3d747918]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-3d747918]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-3d747918]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-3d747918 .4s linear infinite;animation:nprogress-spinner-3d747918 .4s linear infinite}.nprogress-custom-parent[data-v-3d747918]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-3d747918],.nprogress-custom-parent #nprogress .spinner[data-v-3d747918]{position:absolute}@-webkit-keyframes nprogress-spinner-3d747918{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-3d747918{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search[data-v-3d747918]{margin-bottom:54px}.fold[data-v-3d747918]{width:calc(100% - 216px);display:inline-block}.operator[data-v-3d747918]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-3d747918]{width:100%}}.editable-row-operations a[data-v-3d747918]{margin-right:8px}.ant-table-tbody>tr>td[data-v-3d747918]{padding:1px 1px;overflow-wrap:break-word}.ant-form-item[data-v-3d747918]{margin-bottom:5px}
</style>
