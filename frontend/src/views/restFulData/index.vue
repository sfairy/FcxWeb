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
                <template v-if="1==slotProps">
                  <span>
                    Boolean</span>
                  </template>
                  <template v-else>
                    <template v-if="2==slotProps">
                      <span>
                        SByte</span>
                      </template>
                      <template v-else>
                        <template v-if="3==slotProps">
                          <span>
                            Byte</span>
                          </template>
                          <template v-else>
                            <template v-if="4==slotProps">
                              <span>
                                Int16</span>
                              </template>
                              <template v-else>
                                <template v-if="5==slotProps">
                                  <span>
                                    UInt16</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="6==slotProps">
                                      <span>
                                        Int32</span>
                                      </template>
                                      <template v-else>
                                        <template v-if="7==slotProps">
                                          <span>
                                            UInt32</span>
                                          </template>
                                          <template v-else>
                                            <template v-if="8==slotProps">
                                              <span>
                                                Int64</span>
                                              </template>
                                              <template v-else>
                                                <template v-if="9==slotProps">
                                                  <span>
                                                    UInt64</span>
                                                  </template>
                                                  <template v-else>
                                                    <template v-if="10==slotProps">
                                                      <span>
                                                        Float</span>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="11==slotProps">
                                                          <span>
                                                            Double</span>
                                                          </template>
                                                          <template v-else>
                                                            <template v-if="12==slotProps">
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
                                        <template v-if="&quot;ReadOnly&quot;==slotProps">
                                          <span>
                                            ReadOnly</span>
                                          </template>
                                          <template v-else>
                                            <template v-if="&quot;ReadWrite&quot;==slotProps">
                                              <span>
                                                ReadWrite</span>
                                              </template>
                                              <template v-else>
                                                <template v-if="&quot;WriteOnly&quot;==slotProps">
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
                                                  <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event215) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                          <a-drawer :title="isEdit?$t(&quot;dataModel.opcuaModel.EditNodeID&quot;):$t(&quot;dataModel.opcuaModel.AddNodeID&quot;)" width="720" :visible="RegisterVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                                            <a-spin :spinning="ShowRegisterLoading" tip="Loading..." style="padding: 1px">
                                              <a-form :form="RegisterForm" layout="vertical" @submit="AddNodeId">
                                                <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                                </a-alert>
                                                <a-row gutter="16">
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDName&quot;)">
                                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;NodeIDName&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12" style="display: none">
                                                    <a-form-item :label="$t(&quot;dataModel.RESTFulData.NodeIDPath&quot;)">
                                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;NodeIDPath&quot;,{rules:[{required:false,message:$t(&quot;dataModel.opcuaModel.NodeIDPath&quot;),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;)">
                                                      <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;),whitespace:true}]}]" class="DataType">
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
                                                                          <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDAccessLevel&quot;)">
                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDAccessLevel&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDAccessLevel&quot;),whitespace:true}]}]" class="DataType">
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
                                                                                <a-form-item :label="$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)">
                                                                                  <a-tooltip placement="top">
                                                                                    <template>
                                                                                      <span>
                                                                                        {{ $t("dataModel.modbusModel.ConversionExpressionTips") }}</span>
                                                                                      </template>
                                                                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;ConversionExpression&quot;,{rules:[{required:false,message:$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)}]}]">
                                                                                      </a-input>
                                                                                    </a-tooltip>
                                                                                  </a-form-item>
                                                                                </a-col>
                                                                                <a-col span="12">
                                                                                  <a-form-item :label="$t(&quot;dataModel.editData.dataUnit&quot;)">
                                                                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;dataUnit&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.dataUnit&quot;)}]}]">
                                                                                    </a-input>
                                                                                  </a-form-item>
                                                                                </a-col>
                                                                                <a-col span="12">
                                                                                  <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                                                                                    <a-tooltip placement="top">
                                                                                      <template>
                                                                                        <span>
                                                                                          {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                                                                        </template>
                                                                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAlarm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataAlarm&quot;)}]}]" @change="alarmCharge">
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
                                                                                          <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecord&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecord&quot;)}]}]" @change="recordCharge">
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
                                                                                                <a-form-item :label="$t(&quot;dataModel.AlarmLevel&quot;)">
                                                                                                  <a-select autocomplete="autocomplete" v-decorator="[&quot;AlarmLevel&quot;,{rules:[{required:true,message:$t(&quot;dataModel.AlarmLevel&quot;)}]}]">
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
                                                                                                          <a-form-item :label="$t(&quot;dataModel.editData.AlarmMessage&quot;)">
                                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmMessage&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.AlarmMessage&quot;)}]}]">
                                                                                                            </a-input>
                                                                                                          </a-form-item>
                                                                                                        </a-col>
                                                                                                        <a-col span="12">
                                                                                                          <a-form-item :label="$t(&quot;dataModel.editData.AlarmClearMessage&quot;)">
                                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmClearMessage&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.AlarmClearMessage&quot;)}]}]">
                                                                                                            </a-input>
                                                                                                          </a-form-item>
                                                                                                        </a-col>
                                                                                                      </div>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <div>
                                                                                                        <template v-if="recordStatus">
                                                                                                          <a-col span="12">
                                                                                                            <a-form-item :label="$t(&quot;dataModel.dataRecordType&quot;)">
                                                                                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecordType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordType&quot;)}],initialValue:&quot;0&quot;}]" @change="chargeDataRecordType">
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
                                                                                                                    <a-form-item :label="0==DataRecordType?$t(&quot;dataModel.dataRecordChargeValue&quot;):$t(&quot;dataModel.dataRecordChangeRateValue&quot;)">
                                                                                                                      <a-input min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordChargeValue&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordChargeValue&quot;)}]}]" style="width: 100%">
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="recordStatus&&1==DataRecordType">
                                                                                                                  <a-col span="12">
                                                                                                                    <a-form-item :label="$t(&quot;dataModel.editData.dataRecordTime&quot;)">
                                                                                                                      <a-input-number min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordTime&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecordTime&quot;)}]}]" style="width: 100%">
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
                                                                                                              <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDec&quot;)">
                                                                                                                <a-textarea autocomplete="autocomplete" v-decorator="[&quot;NodeIDDec&quot;,{rules:[{required:false,message:$t(&quot;dataModel.opcuaModel.NodeIDDec&quot;),whitespace:true}]}]">
                                                                                                                </a-textarea>
                                                                                                              </a-form-item>
                                                                                                            </a-col>
                                                                                                          </a-row>
                                                                                                        </a-form>
                                                                                                      </a-spin>
                                                                                                      <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                                                                                        <template v-if="isEdit">
                                                                                                          <a-button key="submit" :style="{marginRight:&quot;8px&quot;}" type="primary" @click="save">
                                                                                                            {{ " "+$t("component.deviceDataModel.Edit")+" " }}</a-button>
                                                                                                          </template>
                                                                                                          <template v-else>
                                                                                                            <a-button key="submit" :style="{marginRight:&quot;8px&quot;}" type="primary" @click="AddNodeId">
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
