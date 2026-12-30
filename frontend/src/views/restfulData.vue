<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(clickEvent) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.RESTFulData.AddModelData") }}</a-button>
        <a-button type="default" @click="(clickEvent2) => (onBlackCLK())">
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
              <template #NodeIDDataType="slotScope">
                <template v-if="1==slotScope.text">
                  <span>
                    Boolean</span>
                  </template>
                  <template v-else>
                    <template v-if="2==slotScope.text">
                      <span>
                        SByte</span>
                      </template>
                      <template v-else>
                        <template v-if="3==slotScope.text">
                          <span>
                            Byte</span>
                          </template>
                          <template v-else>
                            <template v-if="4==slotScope.text">
                              <span>
                                Int16</span>
                              </template>
                              <template v-else>
                                <template v-if="5==slotScope.text">
                                  <span>
                                    UInt16</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="6==slotScope.text">
                                      <span>
                                        Int32</span>
                                      </template>
                                      <template v-else>
                                        <template v-if="7==slotScope.text">
                                          <span>
                                            UInt32</span>
                                          </template>
                                          <template v-else>
                                            <template v-if="8==slotScope.text">
                                              <span>
                                                Int64</span>
                                              </template>
                                              <template v-else>
                                                <template v-if="9==slotScope.text">
                                                  <span>
                                                    UInt64</span>
                                                  </template>
                                                  <template v-else>
                                                    <template v-if="10==slotScope.text">
                                                      <span>
                                                        Float</span>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="11==slotScope.text">
                                                          <span>
                                                            Double</span>
                                                          </template>
                                                          <template v-else>
                                                            <template v-if="12==slotScope.text">
                                                              <span>
                                                                String</span>
                                                              </template>
                                                              <template v-else>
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
                                          <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" width="720" :visible="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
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
                                                  <a-col span="12" style="display: none">
                                                    <a-form-item :label="$t('dataModel.RESTFulData.NodeIDPath')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['NodeIDPath',{rules:[{required:false,message:$t('dataModel.opcuaModel.NodeIDPath'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                      <a-select autocomplete="autocomplete" v-decorator="['NodeIDDataType',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]}]" class="DataType">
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
                                                                        <a-col span="12">
                                                                          <a-form-item :label="$t('dataModel.opcuaModel.NodeIDAccessLevel')">
                                                                            <a-select autocomplete="autocomplete" v-decorator="['NodeIDAccessLevel',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDAccessLevel'),whitespace:true}]}]" class="DataType">
                                                                              <a-select-option value="ReadOnly">
                                                                                ReadOnly</a-select-option>
                                                                                <a-select-option value="ReadWrite">
                                                                                  ReadWrite</a-select-option>
                                                                                  <a-select-option value="WriteOnly">
                                                                                    WriteOnly</a-select-option>
                                                                                  </a-select>
                                                                                </a-form-item>
                                                                              </a-col>
                                                                              <a-col span="12">
                                                                                <a-form-item :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                                  <a-tooltip placement="top">
                                                                                    <template>
                                                                                      <span>
                                                                                        {{ $t("dataModel.modbusModel.ConversionExpressionTips") }}</span>
                                                                                      </template>
                                                                                      <a-input autocomplete="autocomplete" v-decorator="['ConversionExpression',{rules:[{required:false,message:$t('dataModel.modbusModel.ConversionExpression')}]}]">
                                                                                      </a-input>
                                                                                    </a-tooltip>
                                                                                  </a-form-item>
                                                                                </a-col>
                                                                                <a-col span="12">
                                                                                  <a-form-item :label="$t('dataModel.editData.dataUnit')">
                                                                                    <a-input autocomplete="autocomplete" v-decorator="['dataUnit',{rules:[{required:false,message:$t('dataModel.editData.dataUnit')}]}]">
                                                                                    </a-input>
                                                                                  </a-form-item>
                                                                                </a-col>
                                                                                <a-col span="12">
                                                                                  <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                                                                    <a-tooltip placement="top">
                                                                                      <template>
                                                                                        <span>
                                                                                          {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                                                                        </template>
                                                                                        <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                                                                          <a-select-option value="1">
                                                                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                            <a-select-option value="0">
                                                                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                            </a-select>
                                                                                          </a-tooltip>
                                                                                        </a-form-item>
                                                                                      </a-col>
                                                                                      <template v-if="alarmStatus">
                                                                                      </template>
                                                                                      <template v-else>
                                                                                        <a-col span="12">
                                                                                          <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                                                            <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                                                              <a-select-option value="1" selectd="">
                                                                                                {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                                <a-select-option value="0">
                                                                                                  {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                                </a-select>
                                                                                              </a-form-item>
                                                                                            </a-col>
                                                                                          </template>
                                                                                          <template v-if="alarmStatus">
                                                                                            <div>
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t('dataModel.AlarmLevel')">
                                                                                                  <a-select autocomplete="autocomplete" v-decorator="['AlarmLevel',{rules:[{required:true,message:$t('dataModel.AlarmLevel')}]}]">
                                                                                                    <a-select-option value="0">
                                                                                                      {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                                                                      <a-select-option value="1">
                                                                                                        {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                                                                        <a-select-option value="2">
                                                                                                          {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                                                                          <a-select-option value="3">
                                                                                                            {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                                                                            <a-select-option value="4">
                                                                                                              {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
                                                                                                            </a-select>
                                                                                                          </a-form-item>
                                                                                                        </a-col>
                                                                                                        <a-col span="12">
                                                                                                          <a-form-item :label="$t('dataModel.editData.AlarmMessage')">
                                                                                                            <a-input autocomplete="autocomplete" v-decorator="['AlarmMessage',{rules:[{required:true,message:$t('dataModel.editData.AlarmMessage')}]}]">
                                                                                                            </a-input>
                                                                                                          </a-form-item>
                                                                                                        </a-col>
                                                                                                        <a-col span="12">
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
                                                                                                          <a-col span="12">
                                                                                                            <a-form-item :label="$t('dataModel.dataRecordType')">
                                                                                                              <a-select autocomplete="autocomplete" v-decorator="['dataRecordType',{rules:[{required:true,message:$t('dataModel.dataRecordType')}],initialValue:'0'}]" @change="chargeDataRecordType">
                                                                                                                <a-select-option value="1">
                                                                                                                  {{ $t("dataModel.dataRecordTimely") }}</a-select-option>
                                                                                                                  <a-select-option value="0">
                                                                                                                    {{ $t("dataModel.dataRecordCharge") }}</a-select-option>
                                                                                                                    <a-select-option value="2">
                                                                                                                      {{ $t("dataModel.dataRecordNow") }}</a-select-option>
                                                                                                                      <a-select-option value="3">
                                                                                                                        {{ $t("dataModel.dataRecordChangeRate") }}</a-select-option>
                                                                                                                      </a-select>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                </template>
                                                                                                                <template v-if="!recordStatus||0!=DataRecordType&&3!=DataRecordType">
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                  <a-col span="12">
                                                                                                                    <a-form-item :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                                      <a-input min="1" autocomplete="autocomplete" v-decorator="['dataRecordChargeValue',{rules:[{required:true,message:$t('dataModel.dataRecordChargeValue')}]}]" style="width: 100%">
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="recordStatus&&1==DataRecordType">
                                                                                                                  <a-col span="12">
                                                                                                                    <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                      <a-input-number min="1" autocomplete="autocomplete" v-decorator="['dataRecordTime',{rules:[{required:true,message:$t('dataModel.editData.dataRecordTime')}]}]" style="width: 100%">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                </template>
                                                                                                              </div>
                                                                                                            </template>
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
                                                                                                            <a-button key="back" @click="(clickEvent3) => { RegisterVisible=false; }">
                                                                                                              {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                            </div>
                                                                                                          </a-drawer>
                                                                                                        </div>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as restfulApi from "@/api/services/restfulApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var itemList = [];
export default {
  name: "RESTFulDataList",
  data: function () {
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
  created: function () {
    this.RESTFulDataList();
    this.registerGroupListTable = true;
  },
  activated: function () {},
  mounted: function () {},
  computed: {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    isSpec: function (value) {
      return /[~!@#$%^&*<>|'-]/gi.test(value);
    },
    isValidateTxtNonSpec: function (itemValue, charAtValue, currentValue) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValue2 = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? currentValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : currentValue();
      } else currentValue();
    },
    chargeDataRecordType: function (fieldValue) {
      this.DataRecordType = parseInt(fieldValue);
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (recordData) {
      var componentInstance = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordData.uuid;
      this.alarmStatus = recordData.alarm;
      this.recordStatus = recordData.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordData.RecordType;
      recordData.recordInterval == 0 && (recordData.recordInterval = 1);
      setTimeout(function () {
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
    save: function () {
      var componentInstance2 = this;
      this.RegisterForm.validateFields(function (entryValue) {
        if (!entryValue) {
          var uuidRecord = {
            uuid: componentInstance2.editingKey,
            muid: componentInstance2.$route.params.uid,
            data: {
              name: componentInstance2.RegisterForm.getFieldValue("NodeIDName"),
              NodeIDPath: componentInstance2.RegisterForm.getFieldValue("NodeIDPath"),
              auth: componentInstance2.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: componentInstance2.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: componentInstance2.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: componentInstance2.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(componentInstance2.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(componentInstance2.RegisterForm.getFieldValue("dataRecord")),
              Description: componentInstance2.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(componentInstance2.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = componentInstance2.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = componentInstance2.RegisterForm.getFieldValue("AlarmClearMessage"));
          uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstance2.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstance2.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstance2.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstance2.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstance2.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var localValue = componentInstance2;
          restfulApi.editrestfulData(uuidRecord).then(function (response) {
            if (response.data.code == 2002) {
              var computedValue = toConsumableArray(localValue.registerGroupDataSource),
                memberValue = computedValue.filter(function (item) {
                  return localValue.editingKey === item.uuid;
                })[0];
              memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.NodeIDPath = localValue.RegisterForm.getFieldValue("NodeIDPath"), memberValue.auth = localValue.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValue.type = localValue.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.unit = localValue.RegisterForm.getFieldValue("dataUnit"), memberValue.conversionExpression = localValue.RegisterForm.getFieldValue("ConversionExpression"), memberValue.alarm = parseInt(localValue.RegisterForm.getFieldValue("dataAlarm")), memberValue.alarmLevel = parseInt(localValue.RegisterForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = localValue.RegisterForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = localValue.RegisterForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(localValue.RegisterForm.getFieldValue("dataRecord")), memberValue.RecordType = parseInt(localValue.RegisterForm.getFieldValue("dataRecordType")), memberValue.recordInterval = parseInt(localValue.RegisterForm.getFieldValue("dataRecordTime")), memberValue.RecordDataCharge = localValue.RegisterForm.getFieldValue("dataRecordChargeValue") ? localValue.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.registerGroupDataSource = computedValue);
              localValue.$message.success(localValue.$t("dataModel.saveSuccess"));
              localValue.RegisterVisible = false;
            } else response.data.code == 2001 ? localValue.$message.error(localValue.$t("dataModel.RESTFulData.RegisterExist")) : localValue.$message.error(localValue.$t("dataModel.saveFailed"));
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
      var componentInstance3 = this;
      componentInstance3.registerGroupDataSource = [];
      restfulApi.getrestfulDataList(muidRecord).then(function (response2) {
        componentInstance3.messageShowLoad = false;
        response2.data.code == 0 && (componentInstance3.registerGroupDataSource = response2.data.list);
      }).catch(function () {
        componentInstance3.messageShowLoad = false;
        componentInstance3.$message.error(componentInstance3.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var componentInstance4 = this;
      this.RegisterForm.validateFields(function (dataValue) {
        if (!dataValue) {
          componentInstance4.messageShowLoad = true;
          var muidRecord2 = {
            muid: componentInstance4.$route.params.uid,
            modeltype: 3,
            name: componentInstance4.RegisterForm.getFieldValue("NodeIDName"),
            NodeIDPath: componentInstance4.RegisterForm.getFieldValue("NodeIDPath"),
            auth: componentInstance4.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: componentInstance4.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: componentInstance4.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstance4.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstance4.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstance4.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstance4.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstance4.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstance4.RegisterForm.getFieldValue("dataRecord")),
            RecordType: componentInstance4.RegisterForm.getFieldValue("dataRecordType") ? parseInt(componentInstance4.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: componentInstance4.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(componentInstance4.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: componentInstance4.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstance4.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: componentInstance4.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstance4.RegisterVisible = false;
          var localValue2 = componentInstance4;
          restfulApi.addrestfulData(muidRecord2).then(function (response3) {
            localValue2.messageShowLoad = false;
            response3.data.code == 2002 ? (localValue2.RESTFulDataList(), localValue2.$message.success(localValue2.$t("dataModel.saveSuccess"))) : response3.data.code == 2001 ? localValue2.$message.error(localValue2.$t("dataModel.RESTFulData.RegisterExist")) : localValue2.$message.error(localValue2.$t("dataModel.saveFailed"));
          }).catch(function () {
            localValue2.messageShowLoad = false;
            localValue2.$message.error(localValue2.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (optionValue, inputValue) {
      var componentInstance5 = this,
        uuidRecord2 = {
          uuid: optionValue,
          muid: inputValue
        };
      restfulApi.delrestfulData(uuidRecord2).then(function (response4) {
        response4.data.code == 200 ? (componentInstance5.$message.success(componentInstance5.$t("dataModel.deleteSuccess")), componentInstance5.RESTFulDataList()) : componentInstance5.$message.error(componentInstance5.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/RestFulModel");
    },
    alarmCharge: function (resultValue) {
      this.alarmStatus = parseInt(resultValue);
      var componentInstance6 = this;
      this.$nextTick(function () {
        componentInstance6.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (selectedValue) {
      this.recordStatus = parseInt(selectedValue);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-363712c6.css */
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
  pointer-events: none;
}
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
  -webkit-animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
  animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.textarea-wrapper {
  position: relative;
  display: block;
}
.textarea-wrapper .m-textarea {
  padding: 8px 12px;
  height: 100%;
}
.textarea-wrapper .m-count {
  color: #808080;
  background: #fff;
  position: absolute;
  font-size: 12px;
  bottom: 8px;
  right: 12px;
}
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
</style>
<style>
/* 反编译自原项目编译样式 chunk-5ec96e96.css */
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
