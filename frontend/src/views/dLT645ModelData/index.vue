<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event159) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.DLT645Model.AddData") }}</a-button>
        <a-button type="link" @click="(event161) => (onBlackCLK())">
          <a-icon type="backward">
          </a-icon>
          {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
        </a-space>
        <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
          <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
            <template v-for="(event173, event174) in registerGroupColumns">
              <template>
                <span :key="event174">
                  {{ $t(event173.slotName) }}</span>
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
                                                  <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event171) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.DLT645Model.DataFlag&quot;)">
                                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;DataFlag&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.DataFlag&quot;),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                                <a-row gutter="16">
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;)">
                                                      <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataType&quot;,{initialValue:&quot;10&quot;,rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;),whitespace:true}]}]" class="DataType">
                                                        <a-select-option value="8">
                                                          Int64</a-select-option>
                                                          <a-select-option value="9">
                                                            UInt64</a-select-option>
                                                            <a-select-option value="10">
                                                              Float</a-select-option>
                                                              <a-select-option value="11">
                                                                Double</a-select-option>
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col span="12">
                                                            <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDAccessLevel&quot;)">
                                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDAccessLevel&quot;,{initialValue:&quot;ReadWrite&quot;,rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDAccessLevel&quot;),whitespace:true}]}]" class="DataType">
                                                                <a-select-option value="ReadOnly">
                                                                  ReadOnly</a-select-option>
                                                                  <a-select-option value="ReadWrite">
                                                                    ReadWrite</a-select-option>
                                                                    <a-select-option value="WriteOnly">
                                                                      WriteOnly</a-select-option>
                                                                    </a-select>
                                                                  </a-form-item>
                                                                </a-col>
                                                              </a-row>
                                                              <a-row gutter="16">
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
                                                                </a-row>
                                                                <a-row gutter="16">
                                                                  <a-col span="12">
                                                                    <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                                                                      <a-tooltip placement="top">
                                                                        <template>
                                                                          <span>
                                                                            {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                                                          </template>
                                                                          <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAlarm&quot;,{initialValue:&quot;0&quot;,rules:[{required:true,message:$t(&quot;dataModel.editData.dataAlarm&quot;)}]}]" @change="alarmCharge">
                                                                            <a-select-option value="1">
                                                                              {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                              <a-select-option value="0">
                                                                                {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                              </a-select>
                                                                            </a-tooltip>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                        <a-col span="12">
                                                                          <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecord&quot;,{initialValue:&quot;0&quot;,rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecord&quot;)}]}]" @change="recordCharge">
                                                                              <a-select-option value="1" selectd="">
                                                                                {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                <a-select-option value="0">
                                                                                  {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                </a-select>
                                                                              </a-form-item>
                                                                            </a-col>
                                                                          </a-row>
                                                                          <template v-if="alarmStatus">
                                                                            <div>
                                                                              <a-row gutter="16">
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
                                                                                        </a-row>
                                                                                      </div>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                      <div>
                                                                                        <a-row gutter="16">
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
                                                                                                </a-row>
                                                                                              </div>
                                                                                            </template>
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
                                                                                              <a-button key="back" @click="(event177) => { RegisterVisible=false; }">
                                                                                                {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                              </div>
                                                                                            </a-drawer>
                                                                                          </div>
</template>

<script>import * as module_4 from "@/utils/modules/2909.js";
import * as module_5 from "@/utils/runtime/c7eb.js";
import * as module_6 from "@/utils/runtime/1da1.js";
import * as module_7 from "@/constants/routes.js";
import * as module_8 from "@/api/services/b775.js";
import * as module_19 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_6edf from "@/constants/modules/6edf.js";
function fn9(param41) {
  return fn10.apply(this, arguments);
}
function fn10() {
  return (fn10 = module_6.a(module_5.a().mark(function fn44(param43) {
    return module_5.a().wrap(function (param47) {
      for (;;) switch (param47.prev = param47.next) {
        case 0:
          return param47.abrupt("return", module_8.g(module_7.CJT188MODELNODEIDADD, module_8.b.POST, param43));
        case 1:
        case "end":
          return param47.stop();
      }
    }, fn44);
  }))).apply(this, arguments);
}
function fn11(param49) {
  return fn12.apply(this, arguments);
}
function fn12() {
  return (fn12 = module_6.a(module_5.a().mark(function fn52(param51) {
    return module_5.a().wrap(function (param55) {
      for (;;) switch (param55.prev = param55.next) {
        case 0:
          return param55.abrupt("return", module_8.g(module_7.CJT188MODELNODEIDDEL, module_8.b.POST, param51));
        case 1:
        case "end":
          return param55.stop();
      }
    }, fn52);
  }))).apply(this, arguments);
}
function fn13(param57) {
  return fn14.apply(this, arguments);
}
function fn14() {
  return (fn14 = module_6.a(module_5.a().mark(function fn60(param59) {
    return module_5.a().wrap(function (param63) {
      for (;;) switch (param63.prev = param63.next) {
        case 0:
          return param63.abrupt("return", module_8.g(module_7.CJT188MODELNODEIDEDIT, module_8.b.POST, param59));
        case 1:
        case "end":
          return param63.stop();
      }
    }, fn60);
  }))).apply(this, arguments);
}
function fn15(param65) {
  return fn16.apply(this, arguments);
}
function fn16() {
  return (fn16 = module_6.a(module_5.a().mark(function fn68(param67) {
    return module_5.a().wrap(function (param71) {
      for (;;) switch (param71.prev = param71.next) {
        case 0:
          return param71.abrupt("return", module_8.g(module_7.CJT188MODELNODEIDLIST, module_8.b.POST, param67));
        case 1:
        case "end":
          return param71.stop();
      }
    }, fn68);
  }))).apply(this, arguments);
}
var list17 = [];
export default {
  name: "DLT645ModelNodeID",
  data: function () {
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
      importUrl: module_7.ImportNodeID + "/" + this.$route.params.uid,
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
      json_fields_cn: {
        "数据名称": "name",
        "信息点地址": "DataIdentification",
        "权限(ReadOnly,ReadWrite)": "auth",
        "类型": {
          field: "type",
          callback: function (param73) {
            switch (param73) {
              case "1":
                return "Boolean";
              case "2":
                return "SByte";
              case "3":
                return "Byte";
              case "4":
                return "Int16";
              case "5":
                return "UInt16";
              case "6":
                return "Int32";
              case "7":
                return "UInt32";
              case "8":
                return "Int64";
              case "9":
                return "UInt64";
              case "10":
                return "Float";
              case "11":
                return "Double";
              case "12":
                return "String";
            }
          }
        },
        "单位": "unit",
        "转换关系": "conversionExpression",
        "是否告警(是,否)": {
          field: "alarm",
          callback: function (param75) {
            switch (param75) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param77) {
            switch (param77) {
              case 0:
                return "提示";
              case 1:
                return "次要";
              case 2:
                return "重要";
              case 3:
                return "紧急";
              case 4:
                return "致命";
            }
          }
        },
        "告警消息": "AlarmMessage",
        "告警消除消息": "AlarmClearMessage",
        "是否存储(是,否)": {
          field: "record",
          callback: function (param79) {
            switch (param79) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param81) {
            switch (param81) {
              case 0:
                return "变化存储";
              case 1:
                return "定时存储";
              case 2:
                return "即时存储";
            }
          }
        },
        "定时时间": "recordInterval",
        "变化值": "RecordDataCharge",
        "保留小数": "FloatAccuracy",
        "模型类型(勿修改)": "modeltype",
        "数据ID(勿修改)": "uuid"
      },
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      exportName: "CJT188数据模板",
      localUpgradeUrl: module_7.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      registerGroupColumns: [{
        slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
        scopedSlots: {
          customRender: "name",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "15%",
        dataIndex: "name"
      }, {
        slotName: this.$t("dataModel.DLT645Model.DataFlag"),
        scopedSlots: {
          customRender: "DataIdentification",
          title: this.$t("dataModel.DLT645Model.DataFlag")
        },
        width: "15%",
        align: "left",
        dataIndex: "DataIdentification"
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
      dataSource: list17,
      registerGroupDataSource: [],
      selectedRows: []
    };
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
    isSpec: function (param83) {
      return /[~!@#$%^&*<>|'-]/gi.test(param83);
    },
    isValidateTxtNonSpec: function (param85, param86, param87) {
      if (null != param86 && "" !== param86) {
        var local88 = param86.charAt(0);
        this.isSpec(param86) || -1 !== param86.indexOf(" ") || !isNaN(parseFloat(local88)) && isFinite(local88) ? param87(new Error(this.$t("status.noSpecialCharOrSpace"))) : param87();
      } else param87();
    },
    localUpgradeCharge: function (param93) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param93.file.status) {
        var local94 = param93.file.response;
        this.$message.destroy();
        local94.Code == 0 ? (this.$message.success("".concat(param93.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local94.Code ? this.$message.error("".concat(param93.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param93.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param93.file.status;
      this.messageShowLoad = false;
    },
    chargeDataRecordType: function (param97) {
      this.DataRecordType = parseInt(param97);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    nodeidImport: function (param99) {
      this.dataSource = [];
      var vm100 = this;
      (this.messageShowLoad = true, "done" === param99.file.status) && (param99.file.response.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
        vm100.$message.destroy();
      }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
        vm100.$message.destroy();
      }, 1000)));
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param103) {
      var vm104 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param103.uuid;
      this.alarmStatus = param103.alarm;
      this.recordStatus = param103.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param103.RecordType;
      param103.recordInterval == 0 && (param103.recordInterval = 1);
      setTimeout(function () {
        vm104.RegisterForm.setFieldsValue({
          NodeIDName: param103.name,
          DataFlag: param103.DataIdentification,
          NodeIDDataType: param103.type,
          NodeIDAccessLevel: param103.auth,
          dataUnit: param103.unit,
          NodeIDDec: param103.Description,
          ConversionExpression: param103.conversionExpression
        });
        param103.alarm == 1 ? vm104.RegisterForm.setFieldsValue({
          dataAlarm: param103.alarm.toString(),
          AlarmLevel: param103.alarmLevel.toString(),
          dataRecord: param103.record.toString(),
          AlarmMessage: param103.AlarmMessage,
          AlarmClearMessage: param103.AlarmClearMessage
        }) : param103.record == 1 ? vm104.RegisterForm.setFieldsValue({
          dataAlarm: param103.alarm.toString(),
          dataRecord: param103.record.toString(),
          dataRecordType: param103.RecordType.toString(),
          dataRecordChargeValue: param103.RecordDataCharge.toString(),
          dataRecordTime: param103.recordInterval.toString()
        }) : vm104.RegisterForm.setFieldsValue({
          dataRecord: param103.record.toString(),
          dataAlarm: param103.alarm.toString()
        });
        vm104.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm107 = this;
      this.RegisterForm.validateFields(function (param109) {
        if (!param109) {
          var record110 = {
            uuid: vm107.editingKey,
            muid: vm107.$route.params.uid,
            data: {
              name: vm107.RegisterForm.getFieldValue("NodeIDName"),
              DataIdentification: vm107.RegisterForm.getFieldValue("DataFlag"),
              auth: vm107.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm107.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: vm107.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: vm107.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm107.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm107.RegisterForm.getFieldValue("dataRecord")),
              Description: vm107.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record110.data.alarm == 1 && (record110.data.alarmLevel = parseInt(vm107.RegisterForm.getFieldValue("AlarmLevel")), record110.data.AlarmMessage = vm107.RegisterForm.getFieldValue("AlarmMessage"), record110.data.AlarmClearMessage = vm107.RegisterForm.getFieldValue("AlarmClearMessage"));
          record110.data.record == 1 && (record110.data.recordInterval = parseInt(vm107.RegisterForm.getFieldValue("dataRecordTime")), record110.data.RecordType = parseInt(vm107.RegisterForm.getFieldValue("dataRecordType")), record110.data.recordInterval = parseInt(vm107.RegisterForm.getFieldValue("dataRecordTime")), record110.data.RecordDataCharge = vm107.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm107.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var local111 = vm107;
          fn13(record110).then(function (param115) {
            if (param115.data.code == 2002) {
              var local116 = module_4.a(local111.registerGroupDataSource),
                local117 = local116.filter(function (param121) {
                  return local111.editingKey === param121.uuid;
                })[0];
              local117 && (local117.name = local111.RegisterForm.getFieldValue("NodeIDName"), local117.DataIdentification = local111.RegisterForm.getFieldValue("DataFlag"), local117.auth = local111.RegisterForm.getFieldValue("NodeIDAccessLevel"), local117.type = local111.RegisterForm.getFieldValue("NodeIDDataType"), local117.unit = local111.RegisterForm.getFieldValue("dataUnit"), local117.conversionExpression = local111.RegisterForm.getFieldValue("ConversionExpression"), local117.alarm = parseInt(local111.RegisterForm.getFieldValue("dataAlarm")), local117.alarmLevel = parseInt(local111.RegisterForm.getFieldValue("AlarmLevel")), local117.AlarmMessage = local111.RegisterForm.getFieldValue("AlarmMessage"), local117.AlarmClearMessage = local111.RegisterForm.getFieldValue("AlarmClearMessage"), local117.record = parseInt(local111.RegisterForm.getFieldValue("dataRecord")), local117.RecordType = parseInt(local111.RegisterForm.getFieldValue("dataRecordType")), local117.recordInterval = parseInt(local111.RegisterForm.getFieldValue("dataRecordTime")), local117.RecordDataCharge = local111.RegisterForm.getFieldValue("dataRecordChargeValue") ? local111.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local111.registerGroupDataSource = local116);
              local111.$message.success(local111.$t("dataModel.saveSuccess"));
              local111.RegisterVisible = false;
            } else local111.$message.error(local111.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record123 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm124 = this;
      vm124.registerGroupDataSource = [];
      fn15(record123).then(function (param127) {
        vm124.messageShowLoad = false;
        param127.data.code == 0 && (vm124.registerGroupDataSource = param127.data.list);
      }).catch(function (param129) {
        vm124.messageShowLoad = false;
        vm124.$message.error(vm124.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm131 = this;
      this.RegisterForm.validateFields(function (param133) {
        if (!param133) {
          vm131.messageShowLoad = true;
          var record134 = {
            muid: vm131.$route.params.uid,
            modeltype: 490,
            name: vm131.RegisterForm.getFieldValue("NodeIDName"),
            DataIdentification: vm131.RegisterForm.getFieldValue("DataFlag"),
            auth: vm131.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm131.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm131.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm131.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm131.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm131.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm131.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm131.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm131.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm131.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm131.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm131.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm131.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm131.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm131.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm131.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm131.RegisterVisible = false;
          var local135 = vm131;
          fn9(record134).then(function (param139) {
            local135.messageShowLoad = false;
            param139.data.code == 2002 ? (local135.NodeIdList(), local135.$message.success(local135.$t("dataModel.saveSuccess"))) : param139.data.code == 2001 ? local135.$message.error(local135.$t("dataModel.modbusModel.RegisterExist")) : local135.$message.error(local135.$t("dataModel.saveFailed"));
          }).catch(function () {
            local135.messageShowLoad = false;
            local135.$message.error(local135.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param141, param142) {
      var vm143 = this;
      fn11({
        uuid: param141,
        muid: param142
      }).then(function (param147) {
        param147.data.code == 200 ? (vm143.$message.success(vm143.$t("dataModel.deleteSuccess")), vm143.NodeIdList()) : vm143.$message.error(vm143.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/CJT188Model");
    },
    alarmCharge: function (param149) {
      this.alarmStatus = parseInt(param149);
      var vm150 = this;
      this.$nextTick(function () {
        vm150.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param153) {
      this.recordStatus = parseInt(param153);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-2fae5662.css"></style>
