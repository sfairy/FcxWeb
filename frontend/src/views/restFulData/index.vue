<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event203) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.RESTFulData.AddModelData") }}</a-button>
        <a-button type="default" @click="(event205) => (onBlackCLK())">
          <a-icon type="backward">
          </a-icon>
          {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
        </a-space>
        <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
          <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
            <template v-for="(event217, event218) in registerGroupColumns">
              <template>
                <span :key="event218">
                  {{ $t(event217.slotName) }}</span>
                </template>
              </template>
              <template #NodeIDDataType="slotProps">
                <template v-if="1==slotProps.text">
                  <span>
                    Boolean</span>
                  </template>
                  <template v-else>
                    <template v-if="2==slotProps.text">
                      <span>
                        SByte</span>
                      </template>
                      <template v-else>
                        <template v-if="3==slotProps.text">
                          <span>
                            Byte</span>
                          </template>
                          <template v-else>
                            <template v-if="4==slotProps.text">
                              <span>
                                Int16</span>
                              </template>
                              <template v-else>
                                <template v-if="5==slotProps.text">
                                  <span>
                                    UInt16</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="6==slotProps.text">
                                      <span>
                                        Int32</span>
                                      </template>
                                      <template v-else>
                                        <template v-if="7==slotProps.text">
                                          <span>
                                            UInt32</span>
                                          </template>
                                          <template v-else>
                                            <template v-if="8==slotProps.text">
                                              <span>
                                                Int64</span>
                                              </template>
                                              <template v-else>
                                                <template v-if="9==slotProps.text">
                                                  <span>
                                                    UInt64</span>
                                                  </template>
                                                  <template v-else>
                                                    <template v-if="10==slotProps.text">
                                                      <span>
                                                        Float</span>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="11==slotProps.text">
                                                          <span>
                                                            Double</span>
                                                          </template>
                                                          <template v-else>
                                                            <template v-if="12==slotProps.text">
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
                                      <template #auth="slotProps">
                                        <template v-if="'ReadOnly'==slotProps">
                                          <span>
                                            ReadOnly</span>
                                          </template>
                                          <template v-else>
                                            <template v-if="'ReadWrite'==slotProps">
                                              <span>
                                                ReadWrite</span>
                                              </template>
                                              <template v-else>
                                                <template v-if="'WriteOnly'==slotProps">
                                                  <span>
                                                    WriteOnly</span>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                </template>
                                              </template>
                                            </template>
                                            <template #action="slotProps">
                                              <div class="editable-row-operations">
                                                <span>
                                                  <a @click="() => (edit(slotIndex))">
                                                    <a-icon type="edit">
                                                    </a-icon>
                                                    {{ " "+$t("dataModel.opcuaModel.NodeIDEdit") }}</a>
                                                  </span>
                                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="(event215) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                                                                                            <a-button key="back" @click="(event221) => { RegisterVisible=false; }">
                                                                                                              {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                            </div>
                                                                                                          </a-drawer>
                                                                                                        </div>
</template>

<script>import * as module_120 from "@/utils/modules/2909.js";
import * as module_121 from "@/api/services/1b23.js";
import * as module_124 from "@/utils/modules/2877.js";
import * as __inline_1b23 from "@/api/services/1b23.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_f8ab from "@/constants/modules/f8ab.js";
var list122 = [];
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
      dataSource: list122,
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
    isSpec: function (param135) {
      return /[~!@#$%^&*<>|'-]/gi.test(param135);
    },
    isValidateTxtNonSpec: function (param137, param138, param139) {
      if (null != param138 && "" !== param138) {
        var local140 = param138.charAt(0);
        this.isSpec(param138) || -1 !== param138.indexOf(" ") || !isNaN(parseFloat(local140)) && isFinite(local140) ? param139(new Error(this.$t("status.noSpecialCharOrSpace"))) : param139();
      } else param139();
    },
    chargeDataRecordType: function (param145) {
      this.DataRecordType = parseInt(param145);
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param147) {
      var vm148 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param147.uuid;
      this.alarmStatus = param147.alarm;
      this.recordStatus = param147.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param147.RecordType;
      param147.recordInterval == 0 && (param147.recordInterval = 1);
      setTimeout(function () {
        vm148.RegisterForm.setFieldsValue({
          NodeIDName: param147.name,
          NodeIDPath: param147.NodeIDPath,
          NodeIDDataType: param147.type,
          NodeIDAccessLevel: param147.auth,
          dataUnit: param147.unit,
          ConversionExpression: param147.conversionExpression
        });
        param147.alarm == 1 ? vm148.RegisterForm.setFieldsValue({
          dataAlarm: param147.alarm.toString(),
          AlarmLevel: param147.alarmLevel.toString(),
          dataRecord: param147.record.toString(),
          AlarmMessage: param147.AlarmMessage,
          AlarmClearMessage: param147.AlarmClearMessage
        }) : param147.record == 1 ? vm148.RegisterForm.setFieldsValue({
          dataAlarm: param147.alarm.toString(),
          dataRecord: param147.record.toString(),
          dataRecordType: param147.RecordType.toString(),
          dataRecordChargeValue: param147.RecordDataCharge.toString(),
          dataRecordTime: param147.recordInterval.toString()
        }) : vm148.RegisterForm.setFieldsValue({
          dataRecord: param147.record.toString(),
          dataAlarm: param147.alarm.toString()
        });
        vm148.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm151 = this;
      this.RegisterForm.validateFields(function (param153) {
        if (!param153) {
          var record154 = {
            uuid: vm151.editingKey,
            muid: vm151.$route.params.uid,
            data: {
              name: vm151.RegisterForm.getFieldValue("NodeIDName"),
              NodeIDPath: vm151.RegisterForm.getFieldValue("NodeIDPath"),
              auth: vm151.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm151.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: vm151.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: vm151.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm151.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm151.RegisterForm.getFieldValue("dataRecord")),
              Description: vm151.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record154.data.alarm == 1 && (record154.data.alarmLevel = parseInt(vm151.RegisterForm.getFieldValue("AlarmLevel")), record154.data.AlarmMessage = vm151.RegisterForm.getFieldValue("AlarmMessage"), record154.data.AlarmClearMessage = vm151.RegisterForm.getFieldValue("AlarmClearMessage"));
          record154.data.record == 1 && (record154.data.recordInterval = parseInt(vm151.RegisterForm.getFieldValue("dataRecordTime")), record154.data.RecordType = parseInt(vm151.RegisterForm.getFieldValue("dataRecordType")), record154.data.recordInterval = parseInt(vm151.RegisterForm.getFieldValue("dataRecordTime")), record154.data.RecordDataCharge = vm151.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm151.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var local155 = vm151;
          module_121.d(record154).then(function (param159) {
            if (param159.data.code == 2002) {
              var local160 = module_120.a(local155.registerGroupDataSource),
                local161 = local160.filter(function (param165) {
                  return local155.editingKey === param165.uuid;
                })[0];
              local161 && (local161.name = local155.RegisterForm.getFieldValue("NodeIDName"), local161.NodeIDPath = local155.RegisterForm.getFieldValue("NodeIDPath"), local161.auth = local155.RegisterForm.getFieldValue("NodeIDAccessLevel"), local161.type = local155.RegisterForm.getFieldValue("NodeIDDataType"), local161.unit = local155.RegisterForm.getFieldValue("dataUnit"), local161.conversionExpression = local155.RegisterForm.getFieldValue("ConversionExpression"), local161.alarm = parseInt(local155.RegisterForm.getFieldValue("dataAlarm")), local161.alarmLevel = parseInt(local155.RegisterForm.getFieldValue("AlarmLevel")), local161.AlarmMessage = local155.RegisterForm.getFieldValue("AlarmMessage"), local161.AlarmClearMessage = local155.RegisterForm.getFieldValue("AlarmClearMessage"), local161.record = parseInt(local155.RegisterForm.getFieldValue("dataRecord")), local161.RecordType = parseInt(local155.RegisterForm.getFieldValue("dataRecordType")), local161.recordInterval = parseInt(local155.RegisterForm.getFieldValue("dataRecordTime")), local161.RecordDataCharge = local155.RegisterForm.getFieldValue("dataRecordChargeValue") ? local155.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local155.registerGroupDataSource = local160);
              local155.$message.success(local155.$t("dataModel.saveSuccess"));
              local155.RegisterVisible = false;
            } else param159.data.code == 2001 ? local155.$message.error(local155.$t("dataModel.RESTFulData.RegisterExist")) : local155.$message.error(local155.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    RESTFulDataList: function () {
      this.messageShowLoad = true;
      var record167 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm168 = this;
      vm168.registerGroupDataSource = [];
      module_121.e(record167).then(function (param171) {
        vm168.messageShowLoad = false;
        param171.data.code == 0 && (vm168.registerGroupDataSource = param171.data.list);
      }).catch(function () {
        vm168.messageShowLoad = false;
        vm168.$message.error(vm168.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm173 = this;
      this.RegisterForm.validateFields(function (param175) {
        if (!param175) {
          vm173.messageShowLoad = true;
          var record176 = {
            muid: vm173.$route.params.uid,
            modeltype: 3,
            name: vm173.RegisterForm.getFieldValue("NodeIDName"),
            NodeIDPath: vm173.RegisterForm.getFieldValue("NodeIDPath"),
            auth: vm173.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm173.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm173.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm173.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm173.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm173.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm173.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm173.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm173.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm173.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm173.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm173.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm173.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm173.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm173.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm173.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm173.RegisterVisible = false;
          var local177 = vm173;
          module_121.b(record176).then(function (param181) {
            local177.messageShowLoad = false;
            param181.data.code == 2002 ? (local177.RESTFulDataList(), local177.$message.success(local177.$t("dataModel.saveSuccess"))) : param181.data.code == 2001 ? local177.$message.error(local177.$t("dataModel.RESTFulData.RegisterExist")) : local177.$message.error(local177.$t("dataModel.saveFailed"));
          }).catch(function () {
            local177.messageShowLoad = false;
            local177.$message.error(local177.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param183, param184) {
      var vm185 = this,
        record186 = {
          uuid: param183,
          muid: param184
        };
      module_121.c(record186).then(function (param191) {
        param191.data.code == 200 ? (vm185.$message.success(vm185.$t("dataModel.deleteSuccess")), vm185.RESTFulDataList()) : vm185.$message.error(vm185.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/RestFulModel");
    },
    alarmCharge: function (param193) {
      this.alarmStatus = parseInt(param193);
      var vm194 = this;
      this.$nextTick(function () {
        vm194.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param197) {
      this.recordStatus = parseInt(param197);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-363712c6.css"></style>
<style src="@/styles/chunks/chunk-5ec96e96.css"></style>
