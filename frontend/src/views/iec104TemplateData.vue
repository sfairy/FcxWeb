<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(clickEvent) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.DLT645Model.AddData") }}</a-button>
        <a-button type="link" @click="handleExport">
          <a-icon type="export">
          </a-icon>
          {{ $t("dataModel.export") }}</a-button>
          <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
            <a-button type="link">
              <a-icon type="import">
              </a-icon>
              {{ " "+$t("dataModel.import")+" " }}</a-button>
            </a-upload>
            <a-button type="link" @click="(clickEvent2) => (onBlackCLK())">
              <a-icon type="backward">
              </a-icon>
              {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
            </a-space>
            <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
              <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                <template v-for="(vforEvent, vforEvent2) in registerGroupColumns">
                  <template>
                    <span :key="vforEvent2">
                      {{ $t(vforEvent.slotName) }}</span>
                    </template>
                  </template>
                  <template #DataCategory="slotScope">
                    <template v-if="1==slotScope.text">
                      <span>
                        {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoXin") }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotScope.text">
                          <span>
                            {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoCe") }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==slotScope.text">
                              <span>
                                {{ " "+$t("dataModel.IEC104Model.DataCategoryMaiChong") }}</span>
                              </template>
                              <template v-else>
                                <template v-if="4==slotScope.text">
                                  <span>
                                    {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoKong") }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="5==slotScope.text">
                                      <span>
                                        {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoTiao") }}</span>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                            </template>
                            <template #NodeIDDataType="slotScope">
                              <template v-if="8==slotScope.text">
                                <span>
                                  Int</span>
                                </template>
                                <template v-else>
                                  <template v-if="10==slotScope.text">
                                    <span>
                                      Float</span>
                                    </template>
                                    <template v-else>
                                    </template>
                                  </template>
                                </template>
                                <template #auth="slotScope">
                                  <template v-if="'ReadOnly'==slotScope">
                                    <span>
                                      ReadOnly</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="'ReadWrite'==slotScope">
                                        <span>
                                          ReadWrite</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="'WriteOnly'==slotScope">
                                            <span>
                                              WriteOnly</span>
                                            </template>
                                            <template v-else>
                                            </template>
                                          </template>
                                        </template>
                                      </template>
                                      <template #action="slotScope">
                                        <div class="editable-row-operations">
                                          <span>
                                            <a @click="() => (edit(slotData))">
                                              <a-icon type="edit">
                                              </a-icon>
                                              {{ " "+$t("dataModel.opcuaModel.NodeIDEdit") }}</a>
                                            </span>
                                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="(confirmEvent) => (deleteRecord(slotData.uuid,slotData.muid))">
                                              <a-icon slot="icon" type="question-circle-o" style="color: red">
                                              </a-icon>
                                              <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                              </a-icon>
                                              <a style="color: #eb2f96">
                                                {{ $t("dataModel.delete") }}</a>
                                              </a-popconfirm>
                                            </div>
                                          </template>
                                        </a-table>
                                      </a-spin>
                                    </a-card>
                                    <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" width="720" zIndex="100" :visible="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                      <a-spin :spinning="ShowRegisterLoading" tip="Loading..." style="padding: 1px">
                                        <a-form :form="RegisterForm" layout="vertical" @submit="AddNodeId">
                                          <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                          </a-alert>
                                          <a-row gutter="16">
                                            <a-col span="12">
                                              <a-form-item :label="$t('dataModel.opcuaModel.NodeIDName')">
                                                <a-input autocomplete="autocomplete" v-decorator="['NodeIDName',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col span="12">
                                              <a-form-item :label="$t('dataModel.IEC104Model.DataFlag')">
                                                <a-input autocomplete="autocomplete" v-decorator="['DataFlag',{rules:[{required:true,message:$t('dataModel.IEC104Model.DataFlag'),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col span="12">
                                              <a-form-item :label="$t('dataModel.IEC104Model.DataCategory')">
                                                <a-select autocomplete="autocomplete" v-decorator="['DataCategory',{initialValue:'1',rules:[{required:true,message:$t('dataModel.IEC104Model.DataCategory'),whitespace:true}]}]" class="DataType" @change="DataCategoryAlarmCharge">
                                                  <a-select-option value="1">
                                                    {{ $t("dataModel.IEC104Model.DataCategoryYaoXin") }}</a-select-option>
                                                    <a-select-option value="2">
                                                      {{ $t("dataModel.IEC104Model.DataCategoryYaoCe") }}</a-select-option>
                                                      <a-select-option value="3">
                                                        {{ $t("dataModel.IEC104Model.DataCategoryMaiChong") }}</a-select-option>
                                                        <a-select-option value="4">
                                                          {{ $t("dataModel.IEC104Model.DataCategoryYaoKong") }}</a-select-option>
                                                          <a-select-option value="5">
                                                            {{ $t("dataModel.IEC104Model.DataCategoryYaoTiao") }}</a-select-option>
                                                          </a-select>
                                                        </a-form-item>
                                                      </a-col>
                                                      <template v-if="4==SelectDataCategory||1==SelectDataCategory">
                                                        <a-col span="12">
                                                          <a-form-item :label="$t('dataModel.IEC104Model.DataCategoryYaoKongType')">
                                                            <a-select autocomplete="autocomplete" v-decorator="['DataCategoryYaoKongType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoKongType'),whitespace:true}]}]" class="DataType">
                                                              <a-select-option value="1">
                                                                {{ $t("dataModel.IEC104Model.DataCategoryYaoKongSingle") }}</a-select-option>
                                                                <a-select-option value="2">
                                                                  {{ $t("dataModel.IEC104Model.DataCategoryYaoKongDouble") }}</a-select-option>
                                                                </a-select>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-else>
                                                          </template>
                                                          <template v-if="5==SelectDataCategory||2==SelectDataCategory">
                                                            <a-col span="12">
                                                              <a-form-item :label="$t('dataModel.IEC104Model.DataCategoryYaoTiaoType')">
                                                                <a-select autocomplete="autocomplete" v-decorator="['DataCategoryYaoTiaoType',{initialValue:'3',rules:[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoTiaoType'),whitespace:true}]}]" class="DataType" @change="DataCategoryYaoTiaoGuiYiCharge">
                                                                  <a-select-option value="1">
                                                                    {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoGuiYi") }}</a-select-option>
                                                                    <a-select-option value="2">
                                                                      {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoBZ") }}</a-select-option>
                                                                      <a-select-option value="3">
                                                                        {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoFloat") }}</a-select-option>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-if="2==SelectDataCategory&&1==DataCategoryYaoTiaoType">
                                                                  <a-col span="12">
                                                                    <a-form-item :label="$t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED')">
                                                                      <a-tooltip placement="top">
                                                                        <template>
                                                                          <span>
                                                                            {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED") }}</span>
                                                                          </template>
                                                                          <a-input autocomplete="autocomplete" v-decorator="['DataCategoryYaoTiaoGuiYiED',{initialValue:'32768',rules:[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED')}]}]">
                                                                          </a-input>
                                                                        </a-tooltip>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                  <a-col span="12">
                                                                    <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                                      <a-select autocomplete="autocomplete" v-decorator="['NodeIDDataType',{initialValue:'10',rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]}]" class="DataType">
                                                                        <a-select-option value="8">
                                                                          Int</a-select-option>
                                                                          <a-select-option value="10">
                                                                            Float</a-select-option>
                                                                          </a-select>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                      <a-col span="12">
                                                                        <a-form-item :label="$t('ISMDataTemplete.TempleteBandData')">
                                                                          <a-input v-decorator="['TempleteBandData',{rules:[{required:true,message:$t('ISMDataTemplete.TempleteBandData'),whitespace:true}]}]">
                                                                            <a-tooltip slot="addonAfter" placement="top">
                                                                              <template>
                                                                                <span>
                                                                                  {{ $t("displayConfig.Properties.SelectValue") }}</span>
                                                                                </template>
                                                                                <icon-font type="icon-xuanzeshuju" @click="(clickEvent3) => (ShowDeviceDataModel())">
                                                                                </icon-font>
                                                                              </a-tooltip>
                                                                            </a-input>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                      </a-row>
                                                                      <a-row gutter="16">
                                                                        <a-col span="24">
                                                                          <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDec')">
                                                                            <a-textarea autocomplete="autocomplete" v-decorator="['NodeIDDec',{rules:[{required:false,message:$t('dataModel.opcuaModel.NodeIDDec'),whitespace:true}]}]">
                                                                            </a-textarea>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                      </a-row>
                                                                    </a-form>
                                                                  </a-spin>
                                                                  <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                                    <template v-if="isEdit">
                                                                      <a-button key="submit" :style="{marginRight:'8px'}" type="primary" @click="save">
                                                                        {{ " "+$t("component.deviceDataModel.Edit")+" " }}</a-button>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a-button key="submit" :style="{marginRight:'8px'}" type="primary" @click="AddNodeId">
                                                                          {{ " "+$t("component.deviceDataModel.submit")+" " }}</a-button>
                                                                        </template>
                                                                        <a-button key="back" @click="(clickEvent4) => { RegisterVisible=false; }">
                                                                          {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                        </div>
                                                                      </a-drawer>
                                                                      <device-data-model ref="deviceDataModel" style="z-index: 999999999" @onSelectDataModel="onSelectData">
                                                                      </device-data-model>
                                                                    </div>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as routes from "@/constants/routes.js";
import * as request2 from "@/api/services/request.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import DeviceDataModelComponent from "@/components/device/deviceDataModel.vue";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
function resolveValue(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.IEC104DATAPUSHADD, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function resolveValue2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.IEC104DATAPUSHDEL, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function resolveValue3(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.IEC104DATAPUSHEDIT, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function resolveValue4(optionValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.IEC104DATAPUSHLIST, request2.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
var itemList = [];
export default {
  name: "IEC104PushData",
  data: function () {
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
      importUrl: routes.ImportNodeID + "/" + this.$route.params.uid,
      registerGroupListTable: true,
      error: "",
      NodeIDAccessLevel: [],
      ShowRegisterLoading: false,
      alarmStatus: 0,
      recordStatus: 0,
      EditForm: this.$form.createForm(this),
      RegisterForm: this.$form.createForm(this),
      selectDataTableUuid: [],
      rowSelection: {
        onSelect: this.onDataTableSelect,
        onSelectAll: this.onDataTableSelectAll
      },
      RegisterVisible: false,
      editVisible: false,
      messageShowLoad: false,
      SelectDataCategory: 1,
      DataCategoryYaoTiaoType: 3,
      RegisterMessageShowLoad: false,
      json_fields_cn: {
        "数据名称": "name",
        "数据类别": {
          field: "DataCategory",
          callback: function (resultValue) {
            switch (resultValue) {
              case 1:
                return "遥信";
              case 2:
                return "遥测";
              case 3:
                return "脉冲(电量)";
              case 4:
                return "遥控";
              case 5:
                return "遥调(设点)";
            }
          }
        },
        "信息点地址": "DataPoint",
        "绑定数据": "BandData",
        "类型": {
          field: "type",
          callback: function (selectedValue) {
            switch (selectedValue) {
              case "8":
                return "Int";
              case "10":
                return "Float";
            }
          }
        },
        "模版数据ID(勿修改)": "uuid"
      },
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      exportName: "IEC104数据点表模板",
      localUpgradeUrl: routes.LOCALUPGATEDATAIEC104DATA + "/" + this.$route.params.uid,
      registerGroupColumns: [{
        slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
        scopedSlots: {
          customRender: "name",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "15%",
        dataIndex: "name"
      }, {
        slotName: this.$t("dataModel.IEC104Model.DataCategory"),
        scopedSlots: {
          customRender: "DataCategory",
          title: this.$t("dataModel.IEC104Model.DataCategory")
        },
        width: "15%",
        align: "left",
        dataIndex: "DataCategory"
      }, {
        slotName: this.$t("dataModel.IEC104Model.DataFlag"),
        scopedSlots: {
          customRender: "DataPoint",
          title: this.$t("dataModel.IEC104Model.DataFlag")
        },
        width: "15%",
        align: "left",
        dataIndex: "DataPoint"
      }, {
        slotName: this.$t("dataModel.opcuaModel.NodeIDDataType"),
        scopedSlots: {
          customRender: "NodeIDDataType",
          title: this.$t("dataModel.opcuaModel.NodeIDDataType")
        },
        width: "15%",
        align: "center",
        dataIndex: "type"
      }, {
        title: this.$t("dataModel.modelTableOpt"),
        width: "15%",
        scopedSlots: {
          customRender: "action"
        }
      }],
      dataSource: itemList,
      registerGroupDataSource: [],
      selectedRows: []
    };
  },
  components: {
    deviceDataModel: DeviceDataModelComponent
  },
  created: function () {
    this.NodeIdList();
    this.registerGroupListTable = true;
  },
  activated: function () {},
  mounted: function () {},
  computed: {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    handleExport: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9() {
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return prevValue5.next = 2, excelExportUtils.createExportDescriptor(componentInstance.registerGroupDataSource, componentInstance.json_fields_cn, componentInstance.exportName);
            case 2:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue9);
      }))();
    },
    ShowDeviceDataModel: function () {
      this.$refs.deviceDataModel.showDataModal();
    },
    onSelectData: function (recordData) {
      var combinedText = recordData.DeviceName + "->" + recordData.name;
      this.RegisterForm.setFieldsValue({
        TempleteBandData: combinedText
      });
    },
    isSpec: function (cellValue) {
      return /[~!@#$%^&*<>|'-]/gi.test(cellValue);
    },
    isValidateTxtNonSpec: function (rowValue, charAtValue, payloadValue) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValue2 = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? payloadValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : payloadValue();
      } else payloadValue();
    },
    chargeDataRecordType: function (valueA) {
      this.DataRecordType = parseInt(valueA);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function (fileValue) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    nodeidImport: function (fileValue2) {
      this.dataSource = [];
      var componentInstance2 = this;
      (this.messageShowLoad = true, "done" === fileValue2.file.status) && (fileValue2.file.response.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
        componentInstance2.$message.destroy();
      }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
        componentInstance2.$message.destroy();
      }, 1000)));
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (recordItem) {
      var componentInstance3 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordItem.uuid;
      this.alarmStatus = recordItem.alarm;
      this.recordStatus = recordItem.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordItem.RecordType;
      this.SelectDataCategory = recordItem.DataCategory;
      this.DataCategoryYaoTiaoType = recordItem.DataCategoryYaoTiaoType;
      recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
      setTimeout(function () {
        componentInstance3.RegisterForm.setFieldsValue({
          NodeIDName: recordItem.name,
          DataFlag: recordItem.DataPoint.toString(),
          DataCategory: recordItem.DataCategory.toString(),
          NodeIDDataType: recordItem.type,
          TempleteBandData: recordItem.BandData,
          NodeIDDec: recordItem.Description,
          DataCategoryYaoKongType: recordItem.DataCategoryYaoKongType ? recordItem.DataCategoryYaoKongType.toString() : "1",
          DataCategoryYaoTiaoType: recordItem.DataCategoryYaoTiaoType ? recordItem.DataCategoryYaoTiaoType.toString() : "2",
          DataCategoryYaoTiaoGuiYiED: recordItem.DataCategoryYaoTiaoGuiYiED ? recordItem.DataCategoryYaoTiaoGuiYiED.toString() : "32768"
        });
        componentInstance3.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var componentInstance4 = this;
      this.RegisterForm.validateFields(function (valueB) {
        if (!valueB) {
          var uuidRecord = {
              uuid: componentInstance4.editingKey,
              muid: componentInstance4.$route.params.uid,
              data: {
                name: componentInstance4.RegisterForm.getFieldValue("NodeIDName"),
                DataPoint: parseInt(componentInstance4.RegisterForm.getFieldValue("DataFlag")),
                DataCategory: parseInt(componentInstance4.RegisterForm.getFieldValue("DataCategory")),
                DataCategoryYaoKongType: parseInt(componentInstance4.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(componentInstance4.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
                DataCategoryYaoTiaoType: parseInt(componentInstance4.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(componentInstance4.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
                DataCategoryYaoTiaoGuiYiED: parseInt(componentInstance4.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(componentInstance4.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
                type: componentInstance4.RegisterForm.getFieldValue("NodeIDDataType"),
                Description: componentInstance4.RegisterForm.getFieldValue("NodeIDDec"),
                BandData: componentInstance4.RegisterForm.getFieldValue("TempleteBandData")
              }
            },
            localValue = componentInstance4;
          resolveValue3(uuidRecord).then(function (response2) {
            if (response2.data.code == 2002) {
              var computedValue = toConsumableArray(localValue.registerGroupDataSource),
                memberValue = computedValue.filter(function (item) {
                  return localValue.editingKey === item.uuid;
                })[0];
              memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.DataPoint = localValue.RegisterForm.getFieldValue("DataFlag"), memberValue.DataCategory = localValue.RegisterForm.getFieldValue("DataCategory"), memberValue.DataCategoryYaoKongType = localValue.RegisterForm.getFieldValue("DataCategoryYaoKongType"), memberValue.DataCategoryYaoTiaoType = localValue.RegisterForm.getFieldValue("DataCategoryYaoTiaoType"), memberValue.DataCategoryYaoTiaoGuiYiED = localValue.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED"), memberValue.type = localValue.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.BandData = localValue.RegisterForm.getFieldValue("TempleteBandData"), memberValue.Description = localValue.RegisterForm.getFieldValue("NodeIDDec"), localValue.registerGroupDataSource = computedValue);
              localValue.$message.success(localValue.$t("dataModel.saveSuccess"));
              localValue.RegisterVisible = false;
            } else localValue.$message.error(localValue.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var muidRecord = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var componentInstance5 = this;
      componentInstance5.registerGroupDataSource = [];
      resolveValue4(muidRecord).then(function (response3) {
        componentInstance5.messageShowLoad = false;
        response3.data.code == 0 && (componentInstance5.registerGroupDataSource = response3.data.list);
      }).catch(function () {
        componentInstance5.messageShowLoad = false;
        componentInstance5.$message.error(componentInstance5.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var componentInstance6 = this;
      this.RegisterForm.validateFields(function (valueC) {
        if (!valueC) {
          componentInstance6.messageShowLoad = true;
          var muidRecord2 = {
            muid: componentInstance6.$route.params.uid,
            name: componentInstance6.RegisterForm.getFieldValue("NodeIDName"),
            DataPoint: parseInt(componentInstance6.RegisterForm.getFieldValue("DataFlag")),
            DataCategory: parseInt(componentInstance6.RegisterForm.getFieldValue("DataCategory")),
            DataCategoryYaoKongType: parseInt(componentInstance6.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(componentInstance6.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
            DataCategoryYaoTiaoType: parseInt(componentInstance6.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(componentInstance6.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
            DataCategoryYaoTiaoGuiYiED: parseInt(componentInstance6.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(componentInstance6.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
            type: componentInstance6.RegisterForm.getFieldValue("NodeIDDataType"),
            BandData: componentInstance6.RegisterForm.getFieldValue("TempleteBandData"),
            Description: componentInstance6.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstance6.RegisterVisible = false;
          var localValue2 = componentInstance6;
          resolveValue(muidRecord2).then(function (response4) {
            localValue2.messageShowLoad = false;
            response4.data.code == 2002 ? (localValue2.NodeIdList(), localValue2.$message.success(localValue2.$t("dataModel.saveSuccess"))) : response4.data.code == 2001 ? localValue2.$message.error(localValue2.$t("dataModel.IEC104Model.IsErrorExist")) : localValue2.$message.error(localValue2.$t("dataModel.saveFailed"));
          }).catch(function () {
            localValue2.messageShowLoad = false;
            localValue2.$message.error(localValue2.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (valueD, valueE) {
      var componentInstance7 = this;
      resolveValue2({
        uuid: valueD,
        muid: valueE
      }).then(function (response5) {
        response5.data.code == 200 ? (componentInstance7.$message.success(componentInstance7.$t("dataModel.deleteSuccess")), componentInstance7.NodeIdList()) : componentInstance7.$message.error(componentInstance7.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DataPush/IEC104DataTemplete");
    },
    alarmCharge: function (valueF) {
      this.alarmStatus = parseInt(valueF);
      var componentInstance8 = this;
      this.$nextTick(function () {
        componentInstance8.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    DataCategoryAlarmCharge: function (valueG) {
      this.SelectDataCategory = parseInt(valueG);
    },
    DataCategoryYaoTiaoGuiYiCharge: function (valueH) {
      this.DataCategoryYaoTiaoType = parseInt(valueH);
    },
    recordCharge: function (valueJ) {
      this.recordStatus = parseInt(valueJ);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-10f08b93.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
}
.disabled,
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.editable-row-operations a {
  margin-right: 8px;
}
.ant-table-tbody > tr > td {
  padding: 1px 1px;
}
.ant-form-item {
  margin-bottom: 5px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.DataType::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
.DataType::-webkit-scrollbar-thumb {
  border-radius: 10px;
  background-color: skyblue;
  background-image: -webkit-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 0,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 0,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 0,
    transparent
  );
}
.DataType::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  background: #ededed;
  border-radius: 10px;
}
</style>
