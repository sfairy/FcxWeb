<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ $t('dataModel.DLT645Model.AddData') }}</a-button>
        <a-button type="link" @click="handleExport">
          <a-icon type="export">
          </a-icon>
          {{ $t('dataModel.export') }}</a-button>
          <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
            <a-button type="link">
              <a-icon type="import">
              </a-icon>
              {{ $t('dataModel.import') }}</a-button>
            </a-upload>
            <a-button type="link" @click="onBlackCLK()">
              <a-icon type="backward">
              </a-icon>
              {{ $t('dataModel.opcuaModel.Back') }}</a-button>
            </a-space>
            <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                <template v-for="(item, index) in registerGroupColumns">
                  <template :slot="item.slotName">
                    <span :key="index">
                      {{ $t(item.slotName) }}</span>
                    </template>
                  </template>
                  <template #DataCategory="slotScope">
                    <template v-if="1==slotScope">
                      <span>
                        {{ $t('dataModel.IEC104Model.DataCategoryYaoXin') }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotScope">
                          <span>
                            {{ $t('dataModel.IEC104Model.DataCategoryYaoCe') }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==slotScope">
                              <span>
                                {{ $t('dataModel.IEC104Model.DataCategoryMaiChong') }}</span>
                              </template>
                              <template v-else>
                                <template v-if="4==slotScope">
                                  <span>
                                    {{ $t('dataModel.IEC104Model.DataCategoryYaoKong') }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="5==slotScope">
                                      <span>
                                        {{ $t('dataModel.IEC104Model.DataCategoryYaoTiao') }}</span>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                            </template>
                            <template #NodeIDDataType="slotScope">
                              <template v-if="8==slotScope">
                                <span>
                                  Int</span>
                                </template>
                                <template v-else>
                                  <template v-if="10==slotScope">
                                    <span>
                                      Float</span>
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
                                          </template>
                                        </template>
                                      </template>
                                      <template #action="slotScope, slotData">
                                        <div class="editable-row-operations">
                                          <span>
                                            <a @click="edit(slotData)">
                                              <a-icon type="edit">
                                              </a-icon>
                                              {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                            </span>
                                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.uuid,slotData.muid)">
                                              <a-icon style="color: red" type="question-circle-o" slot="icon">
                                              </a-icon>
                                              <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                              </a-icon>
                                              <a style="color: #eb2f96">
                                                {{ $t('dataModel.delete') }}</a>
                                              </a-popconfirm>
                                            </div>
                                          </template>
                                        </a-table>
                                      </a-spin>
                                    </a-card>
                                    <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :zIndex="100" :visible="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                      <a-spin style="padding: 1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                        <a-form :form="RegisterForm" layout="vertical" @submit="AddNodeId">
                                          <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                          </a-alert>
                                          <a-row :gutter="16">
                                            <a-col :span="12">
                                              <a-form-item :label="$t('dataModel.opcuaModel.NodeIDName')">
                                                <a-input autocomplete="autocomplete" v-decorator="['NodeIDName',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col :span="12">
                                              <a-form-item :label="$t('dataModel.IEC104Model.DataFlag')">
                                                <a-input autocomplete="autocomplete" v-decorator="['DataFlag',{rules:[{required:true,message:$t('dataModel.IEC104Model.DataFlag'),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col :span="12">
                                              <a-form-item :label="$t('dataModel.IEC104Model.DataCategory')">
                                                <a-select class="DataType" autocomplete="autocomplete" v-decorator="['DataCategory',{initialValue:'1',rules:[{required:true,message:$t('dataModel.IEC104Model.DataCategory'),whitespace:true}]}]" @change="DataCategoryAlarmCharge">
                                                  <a-select-option value="1">
                                                    {{ $t('dataModel.IEC104Model.DataCategoryYaoXin') }}</a-select-option>
                                                    <a-select-option value="2">
                                                      {{ $t('dataModel.IEC104Model.DataCategoryYaoCe') }}</a-select-option>
                                                      <a-select-option value="3">
                                                        {{ $t('dataModel.IEC104Model.DataCategoryMaiChong') }}</a-select-option>
                                                        <a-select-option value="4">
                                                          {{ $t('dataModel.IEC104Model.DataCategoryYaoKong') }}</a-select-option>
                                                          <a-select-option value="5">
                                                            {{ $t('dataModel.IEC104Model.DataCategoryYaoTiao') }}</a-select-option>
                                                          </a-select>
                                                        </a-form-item>
                                                      </a-col>
                                                      <template v-if="4==SelectDataCategory||1==SelectDataCategory">
                                                        <a-col :span="12">
                                                          <a-form-item :label="$t('dataModel.IEC104Model.DataCategoryYaoKongType')">
                                                            <a-select class="DataType" autocomplete="autocomplete" v-decorator="['DataCategoryYaoKongType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoKongType'),whitespace:true}]}]">
                                                              <a-select-option value="1">
                                                                {{ $t('dataModel.IEC104Model.DataCategoryYaoKongSingle') }}</a-select-option>
                                                                <a-select-option value="2">
                                                                  {{ $t('dataModel.IEC104Model.DataCategoryYaoKongDouble') }}</a-select-option>
                                                                </a-select>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="5==SelectDataCategory||2==SelectDataCategory">
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('dataModel.IEC104Model.DataCategoryYaoTiaoType')">
                                                                <a-select class="DataType" autocomplete="autocomplete" v-decorator="['DataCategoryYaoTiaoType',{initialValue:'3',rules:[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoTiaoType'),whitespace:true}]}]" @change="DataCategoryYaoTiaoGuiYiCharge">
                                                                  <a-select-option value="1">
                                                                    {{ $t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYi') }}</a-select-option>
                                                                    <a-select-option value="2">
                                                                      {{ $t('dataModel.IEC104Model.DataCategoryYaoTiaoBZ') }}</a-select-option>
                                                                      <a-select-option value="3">
                                                                        {{ $t('dataModel.IEC104Model.DataCategoryYaoTiaoFloat') }}</a-select-option>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                </template>
                                                                <template v-if="2==SelectDataCategory&amp;&amp;1==DataCategoryYaoTiaoType">
                                                                  <a-col :span="12">
                                                                    <a-form-item :label="$t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED')">
                                                                      <a-tooltip placement="top">
                                                                        <template slot="title">
                                                                          <span>
                                                                            {{ $t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED') }}</span>
                                                                          </template>
                                                                          <a-input autocomplete="autocomplete" v-decorator="['DataCategoryYaoTiaoGuiYiED',{initialValue:'32768',rules:[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED')}]}]">
                                                                          </a-input>
                                                                        </a-tooltip>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                  <a-col :span="12">
                                                                    <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                                      <a-select class="DataType" autocomplete="autocomplete" v-decorator="['NodeIDDataType',{initialValue:'10',rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]}]">
                                                                        <a-select-option value="8">
                                                                          Int</a-select-option>
                                                                          <a-select-option value="10">
                                                                            Float</a-select-option>
                                                                          </a-select>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                      <a-col :span="12">
                                                                        <a-form-item :label="$t('ISMDataTemplete.TempleteBandData')">
                                                                          <a-input v-decorator="['TempleteBandData',{rules:[{required:true,message:$t('ISMDataTemplete.TempleteBandData'),whitespace:true}]}]">
                                                                            <a-tooltip placement="top" slot="addonAfter">
                                                                              <template slot="title">
                                                                                <span>
                                                                                  {{ $t('displayConfig.Properties.SelectValue') }}</span>
                                                                                </template>
                                                                                <icon-font type="icon-xuanzeshuju" @click="ShowDeviceDataModel()">
                                                                                </icon-font>
                                                                              </a-tooltip>
                                                                            </a-input>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                      </a-row>
                                                                      <a-row :gutter="16">
                                                                        <a-col :span="24">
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
                                                                      <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="save">
                                                                        {{ $t('component.deviceDataModel.Edit') }}</a-button>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="AddNodeId">
                                                                          {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                        </template>
                                                                        <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                          {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                        </div>
                                                                      </a-drawer>
                                                                      <device-data-model style="z-index: 999999999" ref="deviceDataModel" @onSelectDataModel="onSelectData">
                                                                      </device-data-model>
                                                                    </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
function resolveValue(this: any, fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult.apply(this, arguments as any);
}
var aResult: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any, itemValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.IEC104DATAPUSHADD, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuinary);
  }));
function resolveValueSecondary(this: any, currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary.apply(this, arguments as any);
}
var aResultSecondary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any, fieldValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.IEC104DATAPUSHDEL, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSenary);
  }));
function resolveValueTertiary(this: any, entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultTertiary.apply(this, arguments as any);
}
var aResultTertiary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any, dataValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.IEC104DATAPUSHEDIT, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSeptenary);
  }));
function resolveValueQuaternary(this: any, optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultQuaternary.apply(this, arguments as any);
}
var aResultQuaternary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any, inputValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.IEC104DATAPUSHLIST, request.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueOctonary);
  }));
var itemList: any[] = [];
export default defineLooseComponent({
  name: "IEC104PushData",
  data: function(this: any) {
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
          callback: function(this: any, resultValue?: any) {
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
          callback: function(this: any, selectedValue?: any) {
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
  created: function(this: any) {
    this.NodeIdList();
    this.registerGroupListTable = true;
  },
  activated: function(this: any) {},
  mounted: function(this: any) {},
  computed: {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    handleExport: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return iteratorStateQuaternary.next = 2, excelExportUtils.createExportDescriptor(componentInstance.registerGroupDataSource, componentInstance.json_fields_cn, componentInstance.exportName);
            case 2:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueNonary);
      }))();
    },
    ShowDeviceDataModel: function(this: any) {
      this.$refs.deviceDataModel.showDataModal();
    },
    onSelectData: function(this: any, recordData?: any) {
      var combinedText = recordData.DeviceName + "->" + recordData.name;
      this.RegisterForm.setFieldsValue({
        TempleteBandData: combinedText
      });
    },
    isSpec: function(this: any, cellValue?: any) {
      return /[~!@#$%^&*<>|'-]/gi.test(cellValue);
    },
    isValidateTxtNonSpec: function(this: any, rowValue?: any, charAtValue?: any, payloadValue?: any) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? payloadValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : payloadValue();
      } else payloadValue();
    },
    chargeDataRecordType: function(this: any, fieldValueTertiary?: any) {
      this.DataRecordType = parseInt(fieldValueTertiary);
    },
    beforeUpload: function(this: any) {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function(this: any, fileValue?: any) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    nodeidImport: function(this: any, fileValueSecondary?: any) {
      this.dataSource = [];
      var componentInstanceSecondary = this;
      (this.messageShowLoad = true, "done" === fileValueSecondary.file.status) && (fileValueSecondary.file.response.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function(this: any) {
        componentInstanceSecondary.$message.destroy();
      }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function(this: any) {
        componentInstanceSecondary.$message.destroy();
      }, 1000)));
      this.messageShowLoad = false;
    },
    onClose: function(this: any) {
      this.RegisterVisible = false;
    },
    edit: function(this: any, recordItem?: any) {
      var componentInstanceTertiary = this;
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
      setTimeout(function(this: any) {
        componentInstanceTertiary.RegisterForm.setFieldsValue({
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
        componentInstanceTertiary.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function(this: any) {
      var componentInstanceQuaternary = this;
      this.RegisterForm.validateFields(function(this: any, fieldValueQuaternary?: any) {
        if (!fieldValueQuaternary) {
          var uuidRecord: Record<string, any> = {
              uuid: componentInstanceQuaternary.editingKey,
              muid: componentInstanceQuaternary.$route.params.uid,
              data: {
                name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
                DataPoint: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataFlag")),
                DataCategory: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategory")),
                DataCategoryYaoKongType: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
                DataCategoryYaoTiaoType: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
                DataCategoryYaoTiaoGuiYiED: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
                type: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDataType"),
                Description: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDec"),
                BandData: componentInstanceQuaternary.RegisterForm.getFieldValue("TempleteBandData")
              }
            },
            localValue = componentInstanceQuaternary;
          resolveValueTertiary(uuidRecord).then(function(this: any, response?: any) {
            if (response.data.code == 2002) {
              var computedValue = toConsumableArray(localValue.registerGroupDataSource),
                memberValue = computedValue.filter(function(this: any, entryItem?: any) {
                  return localValue.editingKey === entryItem.uuid;
                })[0];
              memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.DataPoint = localValue.RegisterForm.getFieldValue("DataFlag"), memberValue.DataCategory = localValue.RegisterForm.getFieldValue("DataCategory"), memberValue.DataCategoryYaoKongType = localValue.RegisterForm.getFieldValue("DataCategoryYaoKongType"), memberValue.DataCategoryYaoTiaoType = localValue.RegisterForm.getFieldValue("DataCategoryYaoTiaoType"), memberValue.DataCategoryYaoTiaoGuiYiED = localValue.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED"), memberValue.type = localValue.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.BandData = localValue.RegisterForm.getFieldValue("TempleteBandData"), memberValue.Description = localValue.RegisterForm.getFieldValue("NodeIDDec"), localValue.registerGroupDataSource = computedValue);
              localValue.$message.success(localValue.$t("dataModel.saveSuccess"));
              localValue.RegisterVisible = false;
            } else localValue.$message.error(localValue.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function(this: any) {
      this.messageShowLoad = true;
      var muidRecord: Record<string, any> = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var componentInstanceQuinary = this;
      componentInstanceQuinary.registerGroupDataSource = [];
      resolveValueQuaternary(muidRecord).then(function(this: any, responseSecondary?: any) {
        componentInstanceQuinary.messageShowLoad = false;
        responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
      }).catch(function(this: any) {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function(this: any) {
      var componentInstanceSenary = this;
      this.RegisterForm.validateFields(function(this: any, fieldValueQuinary?: any) {
        if (!fieldValueQuinary) {
          componentInstanceSenary.messageShowLoad = true;
          var muidRecordSecondary: Record<string, any> = {
            muid: componentInstanceSenary.$route.params.uid,
            name: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDName"),
            DataPoint: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataFlag")),
            DataCategory: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategory")),
            DataCategoryYaoKongType: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
            DataCategoryYaoTiaoType: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
            DataCategoryYaoTiaoGuiYiED: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
            type: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDataType"),
            BandData: componentInstanceSenary.RegisterForm.getFieldValue("TempleteBandData"),
            Description: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstanceSenary.RegisterVisible = false;
          var currentValueSecondary = componentInstanceSenary;
          resolveValue(muidRecordSecondary).then(function(this: any, responseTertiary?: any) {
            currentValueSecondary.messageShowLoad = false;
            responseTertiary.data.code == 2002 ? (currentValueSecondary.NodeIdList(), currentValueSecondary.$message.success(currentValueSecondary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("dataModel.IEC104Model.IsErrorExist")) : currentValueSecondary.$message.error(currentValueSecondary.$t("dataModel.saveFailed"));
          }).catch(function(this: any) {
            currentValueSecondary.messageShowLoad = false;
            currentValueSecondary.$message.error(currentValueSecondary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function(this: any, fieldValueSenary?: any, fieldValueSeptenary?: any) {
      var componentInstanceSeptenary = this;
      resolveValueSecondary({
        uuid: fieldValueSenary,
        muid: fieldValueSeptenary
      }).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 200 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.NodeIdList()) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DataPush/IEC104DataTemplete");
    },
    alarmCharge: function(this: any, fieldValueOctonary?: any) {
      this.alarmStatus = parseInt(fieldValueOctonary);
      var componentInstanceOctonary = this;
      this.$nextTick(function(this: any) {
        componentInstanceOctonary.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    DataCategoryAlarmCharge: function(this: any, fieldValueNonary?: any) {
      this.SelectDataCategory = parseInt(fieldValueNonary);
    },
    DataCategoryYaoTiaoGuiYiCharge: function(this: any, fieldValueDenary?: any) {
      this.DataCategoryYaoTiaoType = parseInt(fieldValueDenary);
    },
    recordCharge: function(this: any, fieldValueAuxiliary?: any) {
      this.recordStatus = parseInt(fieldValueAuxiliary);
    }
  }
});
</script>
<style src="@/styles/views/device/Iec104TemplateData.css"></style>
