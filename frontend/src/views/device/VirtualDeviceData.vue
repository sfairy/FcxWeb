<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ $t('dataModel.RESTFulData.AddModelData') }}</a-button>
        <a-button type="link" @click="handleExport">
          <a-icon type="export">
          </a-icon>
          {{ $t('dataModel.export') }}</a-button>
          <a-upload accept=".xlsx" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
            <a-button type="link">
              <a-icon type="import">
              </a-icon>
              {{ $t('dataModel.import') }}</a-button>
            </a-upload>
            <a-button type="default" @click="onBlackCLK()">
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
                  <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                    <div style="padding: 8px">
                      <a-input style="width: 188px; margin-bottom: 8px; display: block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                      </a-input>
                      <a-button style="width: 90px; margin-right: 8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                        {{ $t('readData.Search') }}</a-button>
                        <a-button style="width: 90px" size="small" @click="handleReset(clearFilters)">
                          {{ $t('readData.Reset') }}</a-button>
                        </div>
                      </template>
                      <template #filterIcon="slotScope">
                        <a-icon :style="{color:slotScope?'#108ee9':void 0}" type="search">
                        </a-icon>
                      </template>
                      <template #oidName="slotScope, slotData, slotPosition, slotMeta">
                        <template v-if="searchText&amp;&amp;searchedColumn===slotMeta.dataIndex">
                          <span>
                            <template v-for="(item, index) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                              <template v-if="item.toLowerCase()===searchText.toLowerCase()">
                                <mark class="highlight" :key="index">
                                  {{ $t(item) }}</mark>
                                </template>
                                <template v-else>
                                  {{ $t(item) }}</template>
                                </template>
                              </span>
                            </template>
                            <template v-else>
                              {{ $t(slotScope) }}</template>
                            </template>
                            <template #NodeIDDataType="slotScope">
                              <template v-if="1==slotScope">
                                <span>
                                  Boolean</span>
                                </template>
                                <template v-else>
                                  <template v-if="2==slotScope">
                                    <span>
                                      SByte</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="3==slotScope">
                                        <span>
                                          Byte</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="4==slotScope">
                                            <span>
                                              Int16</span>
                                            </template>
                                            <template v-else>
                                              <template v-if="5==slotScope">
                                                <span>
                                                  UInt16</span>
                                                </template>
                                                <template v-else>
                                                  <template v-if="6==slotScope">
                                                    <span>
                                                      Int32</span>
                                                    </template>
                                                    <template v-else>
                                                      <template v-if="7==slotScope">
                                                        <span>
                                                          UInt32</span>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="8==slotScope">
                                                            <span>
                                                              Int64</span>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="9==slotScope">
                                                                <span>
                                                                  UInt64</span>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="10==slotScope">
                                                                    <span>
                                                                      Float</span>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="11==slotScope">
                                                                        <span>
                                                                          Double</span>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="12==slotScope">
                                                                            <span>
                                                                              String</span>
                                                                            </template>
                                                                          </template>
                                                                        </template>
                                                                      </template>
                                                                    </template>
                                                                  </template>
                                                                </template>
                                                              </template>
                                                            </template>
                                                          </template>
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
                                                        <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :visible="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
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
                                                                <a-col style="display: none" :span="12">
                                                                  <a-form-item :label="$t('dataModel.RESTFulData.NodeIDPath')">
                                                                    <a-input autocomplete="autocomplete" v-decorator="['NodeIDPath',{rules:[{required:false,message:$t('dataModel.opcuaModel.NodeIDPath'),whitespace:true}]}]">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                                <a-col :span="12">
                                                                  <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                                    <a-select class="DataType" autocomplete="autocomplete" v-decorator="['NodeIDDataType',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]}]">
                                                                      <a-select-option value="1">
                                                                        Boolean</a-select-option>
                                                                        <a-select-option value="3">
                                                                          Byte</a-select-option>
                                                                          <a-select-option value="4">
                                                                            Int16</a-select-option>
                                                                            <a-select-option value="5">
                                                                              UInt16</a-select-option>
                                                                              <a-select-option value="6">
                                                                                Int32</a-select-option>
                                                                                <a-select-option value="7">
                                                                                  UInt32</a-select-option>
                                                                                  <a-select-option value="8">
                                                                                    Int64</a-select-option>
                                                                                    <a-select-option value="9">
                                                                                      UInt64</a-select-option>
                                                                                      <a-select-option value="10">
                                                                                        Float</a-select-option>
                                                                                        <a-select-option value="11">
                                                                                          Double</a-select-option>
                                                                                          <a-select-option value="12">
                                                                                            String</a-select-option>
                                                                                          </a-select>
                                                                                        </a-form-item>
                                                                                      </a-col>
                                                                                      <a-col :span="12">
                                                                                        <a-form-item :label="$t('dataModel.opcuaModel.NodeIDAccessLevel')">
                                                                                          <a-select class="DataType" autocomplete="autocomplete" v-decorator="['NodeIDAccessLevel',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDAccessLevel'),whitespace:true}]}]">
                                                                                            <a-select-option value="ReadOnly">
                                                                                              ReadOnly</a-select-option>
                                                                                              <a-select-option value="ReadWrite">
                                                                                                ReadWrite</a-select-option>
                                                                                                <a-select-option value="WriteOnly">
                                                                                                  WriteOnly</a-select-option>
                                                                                                </a-select>
                                                                                              </a-form-item>
                                                                                            </a-col>
                                                                                            <a-col :span="12">
                                                                                              <a-form-item :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                                                <a-tooltip placement="top">
                                                                                                  <template slot="title">
                                                                                                    <span>
                                                                                                      {{ $t('dataModel.modbusModel.ConversionExpressionTips') }}</span>
                                                                                                    </template>
                                                                                                    <a-input autocomplete="autocomplete" v-decorator="['ConversionExpression',{rules:[{required:false,message:$t('dataModel.modbusModel.ConversionExpression')}]}]">
                                                                                                    </a-input>
                                                                                                  </a-tooltip>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                              <a-col :span="12">
                                                                                                <a-form-item :label="$t('dataModel.editData.dataUnit')">
                                                                                                  <a-input autocomplete="autocomplete" v-decorator="['dataUnit',{rules:[{required:false,message:$t('dataModel.editData.dataUnit')}]}]">
                                                                                                  </a-input>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                              <a-col :span="12">
                                                                                                <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                                                                                  <a-tooltip placement="top">
                                                                                                    <template slot="title">
                                                                                                      <span>
                                                                                                        {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                                                                      </template>
                                                                                                      <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                                                                                        <a-select-option value="1">
                                                                                                          {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                          <a-select-option value="0">
                                                                                                            {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                          </a-select>
                                                                                                        </a-tooltip>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                    <template v-if="!(alarmStatus)">
                                                                                                      <a-col :span="12">
                                                                                                        <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                                                                          <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                                                                            <a-select-option value="1" selectd="">
                                                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                              <a-select-option value="0">
                                                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                              </a-select>
                                                                                                            </a-form-item>
                                                                                                          </a-col>
                                                                                                        </template>
                                                                                                        <template v-if="alarmStatus">
                                                                                                          <div>
                                                                                                            <a-col :span="12">
                                                                                                              <a-form-item :label="$t('dataModel.AlarmLevel')">
                                                                                                                <a-select autocomplete="autocomplete" v-decorator="['AlarmLevel',{rules:[{required:true,message:$t('dataModel.AlarmLevel')}]}]">
                                                                                                                  <a-select-option value="0">
                                                                                                                    {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                                                                                    <a-select-option value="1">
                                                                                                                      {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                                                                                      <a-select-option value="2">
                                                                                                                        {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                                                                                        <a-select-option value="3">
                                                                                                                          {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                                                                                          <a-select-option value="4">
                                                                                                                            {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                                                                                          </a-select>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                      <a-col :span="12">
                                                                                                                        <a-form-item :label="$t('dataModel.editData.AlarmMessage')">
                                                                                                                          <a-input autocomplete="autocomplete" v-decorator="['AlarmMessage',{rules:[{required:true,message:$t('dataModel.editData.AlarmMessage')}]}]">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                      <a-col :span="12">
                                                                                                                        <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')">
                                                                                                                          <a-input autocomplete="autocomplete" v-decorator="['AlarmClearMessage',{rules:[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]}]">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                    </div>
                                                                                                                  </template>
                                                                                                                  <template v-else>
                                                                                                                    <div>
                                                                                                                      <template v-if="recordStatus">
                                                                                                                        <a-col :span="12">
                                                                                                                          <a-form-item :label="$t('dataModel.dataRecordType')">
                                                                                                                            <a-select autocomplete="autocomplete" v-decorator="['dataRecordType',{rules:[{required:true,message:$t('dataModel.dataRecordType')}],initialValue:'0'}]" @change="chargeDataRecordType">
                                                                                                                              <a-select-option value="1">
                                                                                                                                {{ $t('dataModel.dataRecordTimely') }}</a-select-option>
                                                                                                                                <a-select-option value="0">
                                                                                                                                  {{ $t('dataModel.dataRecordCharge') }}</a-select-option>
                                                                                                                                  <a-select-option value="2">
                                                                                                                                    {{ $t('dataModel.dataRecordNow') }}</a-select-option>
                                                                                                                                    <a-select-option value="3">
                                                                                                                                      {{ $t('dataModel.dataRecordChangeRate') }}</a-select-option>
                                                                                                                                    </a-select>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-col>
                                                                                                                              </template>
                                                                                                                              <template v-if="!(!recordStatus||0!=DataRecordType&amp;&amp;3!=DataRecordType)">
                                                                                                                                <a-col :span="12">
                                                                                                                                  <a-form-item :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                                                    <a-input style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordChargeValue',{rules:[{required:true,message:$t('dataModel.dataRecordChargeValue')}]}]">
                                                                                                                                    </a-input>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-col>
                                                                                                                              </template>
                                                                                                                              <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                                                <a-col :span="12">
                                                                                                                                  <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                                    <a-input-number style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordTime',{rules:[{required:true,message:$t('dataModel.editData.dataRecordTime')}]}]">
                                                                                                                                    </a-input-number>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-col>
                                                                                                                              </template>
                                                                                                                            </div>
                                                                                                                          </template>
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
                                                                                                                      </div>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as virtualDeviceApi from "@/api/services/VirtualDeviceApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
var itemList = [];
export default {
  name: "VirtualDeviceDataList",
  data: function () {
    var componentInstance = this;
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      localUpgradeUrl: routes.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      DataRecordType: 0,
      registerGroupListTable: true,
      error: "",
      NodeIDAccessLevel: [],
      ShowRegisterLoading: false,
      alarmStatus: 0,
      recordStatus: 0,
      searchText: "",
      searchInput: null,
      searchedColumn: "",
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
      RegisterMessageShowLoad: false,
      exportName: "VirtualDeviceDataModel",
      json_fields_cn: {
        "数据名称": "name",
        "数据类型": {
          field: "type",
          callback: function (fieldValueSecondary) {
            return componentInstance.getDataTypeText(fieldValueSecondary);
          }
        },
        "读写权限": "auth",
        "数据单位": "unit",
        "转换表达式": "conversionExpression",
        "是否告警": {
          field: "alarm",
          callback: function (itemValue) {
            return componentInstance.getYesNoText(itemValue);
          }
        },
        "告警等级": {
          field: "alarmLevel",
          callback: function (currentValue) {
            return componentInstance.getAlarmLevelText(currentValue);
          }
        },
        "告警显示信息": "AlarmMessage",
        "告警消除信息": "AlarmClearMessage",
        "是否存储": {
          field: "record",
          callback: function (fieldValue) {
            return componentInstance.getYesNoText(fieldValue);
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (entryValue) {
            return componentInstance.getRecordTypeText(entryValue);
          }
        },
        "定时时间": "recordInterval",
        "变化值": "RecordDataCharge",
        "描述": "Description",
        "模型类型(勿修改)": "modeltype",
        "数据ID(勿修改，留空即可新增)": "uuid"
      },
      registerGroupColumns: [{
        slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
        scopedSlots: {
          filterDropdown: "filterDropdown",
          filterIcon: "filterIcon",
          customRender: "oidName",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "20%",
        dataIndex: "name",
        onFilter: function (toLowerCaseValue, recordData) {
          return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (dataValue) {
          dataValue && setTimeout(function () {
            componentInstance.searchInput.focus();
          }, 0);
        }
      }, {
        slotName: this.$t("dataModel.opcuaModel.NodeIDDataType"),
        scopedSlots: {
          customRender: "NodeIDDataType",
          title: this.$t("dataModel.opcuaModel.NodeIDDataType")
        },
        width: "10%",
        align: "center",
        dataIndex: "type"
      }, {
        slotName: this.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
        scopedSlots: {
          customRender: "NodeIDAccessLevel",
          title: this.$t("dataModel.opcuaModel.NodeIDAccessLevel")
        },
        width: "15%",
        align: "center",
        dataIndex: "auth"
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
  created: function () {
    this.RESTFulDataList();
    this.registerGroupListTable = true;
  },
  activated: function () {},
  mounted: function () {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    handleExport: function () {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return localValue = componentInstanceSecondary.registerGroupDataSource.map(function (entryItem) {
                var resultRecord = {};
                for (var currentValueSecondary in componentInstanceSecondary.json_fields_cn) {
                  var localValue2Value = componentInstanceSecondary.json_fields_cn[currentValueSecondary];
                  if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                    if ("object" === typeofValue(localValue2Value) && localValue2Value.field) {
                      var memberValue = entryItem[localValue2Value.field];
                      resultRecord[currentValueSecondary] = localValue2Value.callback ? localValue2Value.callback(memberValue) : memberValue;
                    }
                  }
                }
                return resultRecord["模型类型(勿修改)"] = 480, resultRecord;
              }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstanceSecondary.json_fields_cn, componentInstanceSecondary.exportName, "", false);
            case 3:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue);
      }))();
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function (fileValue) {
      if (this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.RESTFulDataList()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === fileValue.file.status) return;
      }
      this.messageShowLoad = false;
    },
    getDataTypeText: function (optionValue) {
      return {
        1: "Boolean",
        2: "SByte",
        3: "Byte",
        4: "Int16",
        5: "UInt16",
        6: "Int32",
        7: "UInt32",
        8: "Int64",
        9: "UInt64",
        10: "Float",
        11: "Double",
        12: "String"
      }[optionValue && optionValue.toString()] || optionValue;
    },
    getYesNoText: function (inputValue) {
      return parseInt(inputValue, 10) === 1 ? "是" : "否";
    },
    getAlarmLevelText: function (resultValue) {
      return {
        0: "提示",
        1: "次要",
        2: "重要",
        3: "严重",
        4: "致命"
      }[parseInt(resultValue, 10)] || "提示";
    },
    getRecordTypeText: function (selectedValue) {
      return {
        0: "变化存储",
        1: "定时存储",
        2: "即时存储"
      }[parseInt(selectedValue, 10)] || "变化存储";
    },
    isSpec: function (cellValue) {
      return /[~!@#$%^&*<>|'-]/gi.test(cellValue);
    },
    isValidateTxtNonSpec: function (rowValue, charAtValue, payloadValue) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? payloadValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : payloadValue();
      } else payloadValue();
    },
    handleSearch: function (fieldValueTertiary, fieldValueQuaternary, fieldValueQuinary) {
      fieldValueQuaternary();
      this.searchText = fieldValueTertiary[0];
      this.searchedColumn = fieldValueQuinary;
    },
    handleReset: function (fieldValueSenary) {
      fieldValueSenary();
      this.searchText = "";
    },
    chargeDataRecordType: function (fieldValueSeptenary) {
      this.DataRecordType = parseInt(fieldValueSeptenary);
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (recordItem) {
      var componentInstanceTertiary = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordItem.uuid;
      this.alarmStatus = recordItem.alarm;
      this.recordStatus = recordItem.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordItem.RecordType;
      recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
      setTimeout(function () {
        componentInstanceTertiary.RegisterForm.setFieldsValue({
          NodeIDName: recordItem.name,
          NodeIDPath: recordItem.NodeIDPath,
          NodeIDDataType: recordItem.type,
          NodeIDAccessLevel: recordItem.auth,
          dataUnit: recordItem.unit,
          ConversionExpression: recordItem.conversionExpression
        });
        recordItem.alarm == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataAlarm: recordItem.alarm.toString(),
          AlarmLevel: recordItem.alarmLevel.toString(),
          dataRecord: recordItem.record.toString(),
          AlarmMessage: recordItem.AlarmMessage,
          AlarmClearMessage: recordItem.AlarmClearMessage
        }) : recordItem.record == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataAlarm: recordItem.alarm.toString(),
          dataRecord: recordItem.record.toString(),
          dataRecordType: recordItem.RecordType.toString(),
          dataRecordChargeValue: recordItem.RecordDataCharge.toString(),
          dataRecordTime: recordItem.recordInterval.toString()
        }) : componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataRecord: recordItem.record.toString(),
          dataAlarm: recordItem.alarm.toString()
        });
        componentInstanceTertiary.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var componentInstanceQuaternary = this;
      this.RegisterForm.validateFields(function (fieldValueOctonary) {
        if (!fieldValueOctonary) {
          var uuidRecord = {
            uuid: componentInstanceQuaternary.editingKey,
            muid: componentInstanceQuaternary.$route.params.uid,
            data: {
              name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
              NodeIDPath: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDPath"),
              auth: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: componentInstanceQuaternary.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: componentInstanceQuaternary.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecord")),
              Description: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmClearMessage"));
          uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var currentValueTertiary = componentInstanceQuaternary;
          virtualDeviceApi.editVirtualDeviceData(uuidRecord).then(function (response) {
            if (response.data.code == 2002) {
              var computedValue = toConsumableArray(currentValueTertiary.registerGroupDataSource),
                memberValueSecondary = computedValue.filter(function (entryItemSecondary) {
                  return currentValueTertiary.editingKey === entryItemSecondary.uuid;
                })[0];
              memberValueSecondary && (memberValueSecondary.name = currentValueTertiary.RegisterForm.getFieldValue("NodeIDName"), memberValueSecondary.NodeIDPath = currentValueTertiary.RegisterForm.getFieldValue("NodeIDPath"), memberValueSecondary.auth = currentValueTertiary.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValueSecondary.type = currentValueTertiary.RegisterForm.getFieldValue("NodeIDDataType"), memberValueSecondary.unit = currentValueTertiary.RegisterForm.getFieldValue("dataUnit"), memberValueSecondary.conversionExpression = currentValueTertiary.RegisterForm.getFieldValue("ConversionExpression"), memberValueSecondary.alarm = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataAlarm")), memberValueSecondary.alarmLevel = parseInt(currentValueTertiary.RegisterForm.getFieldValue("AlarmLevel")), memberValueSecondary.AlarmMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmMessage"), memberValueSecondary.AlarmClearMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmClearMessage"), memberValueSecondary.record = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecord")), memberValueSecondary.RecordType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordType")), memberValueSecondary.recordInterval = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordTime")), memberValueSecondary.RecordDataCharge = currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", currentValueTertiary.registerGroupDataSource = computedValue);
              currentValueTertiary.$message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
              currentValueTertiary.RegisterVisible = false;
            } else response.data.code == 2001 ? currentValueTertiary.$message.error(currentValueTertiary.$t("dataModel.RESTFulData.RegisterExist")) : currentValueTertiary.$message.error(currentValueTertiary.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    RESTFulDataList: function () {
      this.messageShowLoad = true;
      var muidRecord = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var componentInstanceQuinary = this;
      componentInstanceQuinary.registerGroupDataSource = [];
      virtualDeviceApi.getVirtualDeviceDataList(muidRecord).then(function (responseSecondary) {
        componentInstanceQuinary.messageShowLoad = false;
        responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
      }).catch(function () {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var componentInstanceSenary = this;
      this.RegisterForm.validateFields(function (fieldValueNonary) {
        if (!fieldValueNonary) {
          componentInstanceSenary.messageShowLoad = true;
          var muidRecordSecondary = {
            muid: componentInstanceSenary.$route.params.uid,
            modeltype: 3,
            name: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDName"),
            NodeIDPath: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDPath"),
            auth: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: componentInstanceSenary.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstanceSenary.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstanceSenary.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstanceSenary.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecord")),
            RecordType: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstanceSenary.RegisterVisible = false;
          var currentValueQuaternary = componentInstanceSenary;
          virtualDeviceApi.addVirtualDeviceData(muidRecordSecondary).then(function (responseTertiary) {
            currentValueQuaternary.messageShowLoad = false;
            responseTertiary.data.code == 2002 ? (currentValueQuaternary.RESTFulDataList(), currentValueQuaternary.$message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? currentValueQuaternary.$message.error(currentValueQuaternary.$t("dataModel.RESTFulData.RegisterExist")) : currentValueQuaternary.$message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
          }).catch(function () {
            currentValueQuaternary.messageShowLoad = false;
            currentValueQuaternary.$message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (fieldValueDenary, fieldValueAuxiliary) {
      var componentInstanceSeptenary = this,
        uuidRecordSecondary = {
          uuid: fieldValueDenary,
          muid: fieldValueAuxiliary
        };
      virtualDeviceApi.delVirtualDeviceData(uuidRecordSecondary).then(function (responseQuaternary) {
        responseQuaternary.data.code == 200 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.RESTFulDataList()) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/VirtualDevice");
    },
    alarmCharge: function (fieldValueAlternate) {
      this.alarmStatus = parseInt(fieldValueAlternate);
      var componentInstanceOctonary = this;
      this.$nextTick(function () {
        componentInstanceOctonary.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (fieldValueBackup) {
      this.recordStatus = parseInt(fieldValueBackup);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-5b3be599.css */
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
