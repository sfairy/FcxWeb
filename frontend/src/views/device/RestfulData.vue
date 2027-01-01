<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ $t('dataModel.RESTFulData.AddModelData') }}</a-button>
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as restfulApi from "@/api/services/RestfulApi";
var itemList: any[] = [];
export default defineLooseComponent({
  name: "RESTFulDataList",
  data: function(this: any) {
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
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
      RegisterMessageShowLoad: false,
      registerGroupColumns: [{
        slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
        scopedSlots: {
          customRender: "name",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "15%",
        dataIndex: "name"
      }, {
        slotName: this.$t("dataModel.RESTFulData.NodeIDPath"),
        scopedSlots: {
          customRender: "uuid",
          title: this.$t("dataModel.RESTFulData.NodeIDPath")
        },
        width: "20%",
        align: "left",
        dataIndex: "uuid"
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
  created: function(this: any) {
    this.RESTFulDataList();
    this.registerGroupListTable = true;
  },
  activated: function(this: any) {},
  mounted: function(this: any) {},
  computed: {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    isSpec: function(this: any, fieldValueSecondary?: any) {
      return /[~!@#$%^&*<>|'-]/gi.test(fieldValueSecondary);
    },
    isValidateTxtNonSpec: function(this: any, itemValue?: any, charAtValue?: any, currentValue?: any) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? currentValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : currentValue();
      } else currentValue();
    },
    chargeDataRecordType: function(this: any, fieldValue?: any) {
      this.DataRecordType = parseInt(fieldValue);
    },
    onClose: function(this: any) {
      this.RegisterVisible = false;
    },
    edit: function(this: any, recordData?: any) {
      var componentInstance = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordData.uuid;
      this.alarmStatus = recordData.alarm;
      this.recordStatus = recordData.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordData.RecordType;
      recordData.recordInterval == 0 && (recordData.recordInterval = 1);
      setTimeout(function(this: any) {
        componentInstance.RegisterForm.setFieldsValue({
          NodeIDName: recordData.name,
          NodeIDPath: recordData.NodeIDPath,
          NodeIDDataType: recordData.type,
          NodeIDAccessLevel: recordData.auth,
          dataUnit: recordData.unit,
          ConversionExpression: recordData.conversionExpression
        });
        recordData.alarm == 1 ? componentInstance.RegisterForm.setFieldsValue({
          dataAlarm: recordData.alarm.toString(),
          AlarmLevel: recordData.alarmLevel.toString(),
          dataRecord: recordData.record.toString(),
          AlarmMessage: recordData.AlarmMessage,
          AlarmClearMessage: recordData.AlarmClearMessage
        }) : recordData.record == 1 ? componentInstance.RegisterForm.setFieldsValue({
          dataAlarm: recordData.alarm.toString(),
          dataRecord: recordData.record.toString(),
          dataRecordType: recordData.RecordType.toString(),
          dataRecordChargeValue: recordData.RecordDataCharge.toString(),
          dataRecordTime: recordData.recordInterval.toString()
        }) : componentInstance.RegisterForm.setFieldsValue({
          dataRecord: recordData.record.toString(),
          dataAlarm: recordData.alarm.toString()
        });
        componentInstance.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function(this: any) {
      var componentInstanceSecondary = this;
      this.RegisterForm.validateFields(function(this: any, entryValue?: any) {
        if (!entryValue) {
          var uuidRecord: Record<string, any> = {
            uuid: componentInstanceSecondary.editingKey,
            muid: componentInstanceSecondary.$route.params.uid,
            data: {
              name: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDName"),
              NodeIDPath: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDPath"),
              auth: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: componentInstanceSecondary.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: componentInstanceSecondary.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataRecord")),
              Description: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = componentInstanceSecondary.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = componentInstanceSecondary.RegisterForm.getFieldValue("AlarmClearMessage"));
          uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var localValue = componentInstanceSecondary;
          restfulApi.editrestfulData(uuidRecord).then(function(this: any, response?: any) {
            if (response.data.code == 2002) {
              var computedValue = toConsumableArray(localValue.registerGroupDataSource),
                memberValue = computedValue.filter(function(this: any, entryItem?: any) {
                  return localValue.editingKey === entryItem.uuid;
                })[0];
              memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.NodeIDPath = localValue.RegisterForm.getFieldValue("NodeIDPath"), memberValue.auth = localValue.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValue.type = localValue.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.unit = localValue.RegisterForm.getFieldValue("dataUnit"), memberValue.conversionExpression = localValue.RegisterForm.getFieldValue("ConversionExpression"), memberValue.alarm = parseInt(localValue.RegisterForm.getFieldValue("dataAlarm")), memberValue.alarmLevel = parseInt(localValue.RegisterForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = localValue.RegisterForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = localValue.RegisterForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(localValue.RegisterForm.getFieldValue("dataRecord")), memberValue.RecordType = parseInt(localValue.RegisterForm.getFieldValue("dataRecordType")), memberValue.recordInterval = parseInt(localValue.RegisterForm.getFieldValue("dataRecordTime")), memberValue.RecordDataCharge = localValue.RegisterForm.getFieldValue("dataRecordChargeValue") ? localValue.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.registerGroupDataSource = computedValue);
              localValue.$message.success(localValue.$t("dataModel.saveSuccess"));
              localValue.RegisterVisible = false;
            } else response.data.code == 2001 ? localValue.$message.error(localValue.$t("dataModel.RESTFulData.RegisterExist")) : localValue.$message.error(localValue.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    RESTFulDataList: function(this: any) {
      this.messageShowLoad = true;
      var muidRecord: Record<string, any> = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var componentInstanceTertiary = this;
      componentInstanceTertiary.registerGroupDataSource = [];
      restfulApi.getrestfulDataList(muidRecord).then(function(this: any, responseSecondary?: any) {
        componentInstanceTertiary.messageShowLoad = false;
        responseSecondary.data.code == 0 && (componentInstanceTertiary.registerGroupDataSource = responseSecondary.data.list);
      }).catch(function(this: any) {
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function(this: any) {
      var componentInstanceQuaternary = this;
      this.RegisterForm.validateFields(function(this: any, dataValue?: any) {
        if (!dataValue) {
          componentInstanceQuaternary.messageShowLoad = true;
          var muidRecordSecondary: Record<string, any> = {
            muid: componentInstanceQuaternary.$route.params.uid,
            modeltype: 3,
            name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
            NodeIDPath: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDPath"),
            auth: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: componentInstanceQuaternary.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstanceQuaternary.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecord")),
            RecordType: componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstanceQuaternary.RegisterVisible = false;
          var currentValueSecondary = componentInstanceQuaternary;
          restfulApi.addrestfulData(muidRecordSecondary).then(function(this: any, responseTertiary?: any) {
            currentValueSecondary.messageShowLoad = false;
            responseTertiary.data.code == 2002 ? (currentValueSecondary.RESTFulDataList(), currentValueSecondary.$message.success(currentValueSecondary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("dataModel.RESTFulData.RegisterExist")) : currentValueSecondary.$message.error(currentValueSecondary.$t("dataModel.saveFailed"));
          }).catch(function(this: any) {
            currentValueSecondary.messageShowLoad = false;
            currentValueSecondary.$message.error(currentValueSecondary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function(this: any, optionValue?: any, inputValue?: any) {
      var componentInstanceQuinary = this,
        uuidRecordSecondary: Record<string, any> = {
          uuid: optionValue,
          muid: inputValue
        };
      restfulApi.delrestfulData(uuidRecordSecondary).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 200 ? (componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.deleteSuccess")), componentInstanceQuinary.RESTFulDataList()) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/RestFulModel");
    },
    alarmCharge: function(this: any, resultValue?: any) {
      this.alarmStatus = parseInt(resultValue);
      var componentInstanceSenary = this;
      this.$nextTick(function(this: any) {
        componentInstanceSenary.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function(this: any, selectedValue?: any) {
      this.recordStatus = parseInt(selectedValue);
    }
  }
});
</script>
<style src="@/styles/views/device/RestfulData.css"></style>
