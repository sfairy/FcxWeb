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
                                                      <a-col :span="12">
                                                        <a-form-item :label="$t('dataModel.DLT645Model.DataFlag')">
                                                          <a-input autocomplete="autocomplete" v-decorator="['DataFlag',{rules:[{required:true,message:$t('dataModel.DLT645Model.DataFlag'),whitespace:true}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                    </a-row>
                                                    <a-row :gutter="16">
                                                      <a-col :span="12">
                                                        <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                          <a-select class="DataType" autocomplete="autocomplete" v-decorator="['NodeIDDataType',{initialValue:'10',rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]}]">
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
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('dataModel.opcuaModel.NodeIDAccessLevel')">
                                                                  <a-select class="DataType" autocomplete="autocomplete" v-decorator="['NodeIDAccessLevel',{initialValue:'ReadWrite',rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDAccessLevel'),whitespace:true}]}]">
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
                                                                  <a-row :gutter="16">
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
                                                                    </a-row>
                                                                    <a-row :gutter="16">
                                                                      <a-col :span="12">
                                                                        <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                                                          <a-tooltip placement="top">
                                                                            <template slot="title">
                                                                              <span>
                                                                                {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                                              </template>
                                                                              <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{initialValue:'0',rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                                                                <a-select-option value="1">
                                                                                  {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                  <a-select-option value="0">
                                                                                    {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                  </a-select>
                                                                                </a-tooltip>
                                                                              </a-form-item>
                                                                            </a-col>
                                                                            <a-col :span="12">
                                                                              <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                                                <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{initialValue:'0',rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                                                  <a-select-option value="1" selectd="">
                                                                                    {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                    <a-select-option value="0">
                                                                                      {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                    </a-select>
                                                                                  </a-form-item>
                                                                                </a-col>
                                                                              </a-row>
                                                                              <template v-if="alarmStatus">
                                                                                <div>
                                                                                  <a-row :gutter="16">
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
                                                                                            </a-row>
                                                                                          </div>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <div>
                                                                                            <a-row :gutter="16">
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
                                                                                                              <a-select-option value="4">
                                                                                                                {{ $t('dataModel.dataRecordExactly') }}</a-select-option>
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
                                                                                                        <template v-if="recordStatus&amp;&amp;4==DataRecordType">
                                                                                                          <a-col :span="12">
                                                                                                            <a-form-item :label="$t('dataModel.dataRecordExactlyInterval')">
                                                                                                              <a-select autocomplete="autocomplete" v-decorator="['dataRecordExactlyInterval',{rules:[{required:true,message:$t('dataModel.dataRecordExactlyInterval')}],initialValue:'5'}]">
                                                                                                                <a-select-option value="1">
                                                                                                                  {{ $t('dataModel.dataRecordExactly5') }}</a-select-option>
                                                                                                                  <a-select-option value="2">
                                                                                                                    {{ $t('dataModel.dataRecordExactly10') }}</a-select-option>
                                                                                                                    <a-select-option value="3">
                                                                                                                      {{ $t('dataModel.dataRecordExactly15') }}</a-select-option>
                                                                                                                      <a-select-option value="4">
                                                                                                                        {{ $t('dataModel.dataRecordExactly30') }}</a-select-option>
                                                                                                                        <a-select-option value="5">
                                                                                                                          {{ $t('dataModel.dataRecordExactly60') }}</a-select-option>
                                                                                                                        </a-select>
                                                                                                                      </a-form-item>
                                                                                                                    </a-col>
                                                                                                                  </template>
                                                                                                                </a-row>
                                                                                                              </div>
                                                                                                            </template>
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
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
function resolveValue(fieldValueSecondary) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.DLT645MODELNODEIDADD, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function resolveValueSecondary(currentValue) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.DLT645MODELNODEIDDEL, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function resolveValueTertiary(entryValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.DLT645MODELNODEIDEDIT, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSeptenary);
  }))).apply(this, arguments);
}
function resolveValueQuaternary(optionValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.DLT645MODELNODEIDLIST, request.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
var itemList = [];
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
      RegisterMessageShowLoad: false,
      json_fields_cn: {
        "数据名称": "name",
        "信息点地址": "DataIdentification",
        "权限(ReadOnly,ReadWrite)": "auth",
        "类型": {
          field: "type",
          callback: function (resultValue) {
            switch (resultValue) {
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
          callback: function (selectedValue) {
            switch (selectedValue) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (cellValue) {
            switch (cellValue) {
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
          callback: function (rowValue) {
            switch (rowValue) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (payloadValue) {
            switch (payloadValue) {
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
      exportName: "DLT645数据模板",
      localUpgradeUrl: routes.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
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
      dataSource: itemList,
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
    handleExport: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return localValue = componentInstance.registerGroupDataSource.map(function (entryItem) {
                var resultRecord = {};
                for (var currentValueSecondary in componentInstance.json_fields_cn) {
                  var localValue2Value = componentInstance.json_fields_cn[currentValueSecondary];
                  if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                    if ("object" === typeofValue(localValue2Value) && localValue2Value.field) {
                      var memberValue = entryItem[localValue2Value.field];
                      localValue2Value.callback ? resultRecord[currentValueSecondary] = localValue2Value.callback(memberValue) : resultRecord[currentValueSecondary] = memberValue;
                    }
                  }
                }
                return resultRecord;
              }), iteratorStateQuaternary.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstance.json_fields_cn, componentInstance.exportName, "", false);
            case 3:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueNonary);
      }))();
    },
    isSpec: function (fieldValueTertiary) {
      return /[~!@#$%^&*<>|'-]/gi.test(fieldValueTertiary);
    },
    isValidateTxtNonSpec: function (fieldValueQuaternary, charAtValue, fieldValueQuinary) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? fieldValueQuinary(new Error(this.$t("status.noSpecialCharOrSpace"))) : fieldValueQuinary();
      } else fieldValueQuinary();
    },
    localUpgradeCharge: function (fileValue) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    chargeDataRecordType: function (fieldValueSenary) {
      this.DataRecordType = parseInt(fieldValueSenary);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    nodeidImport: function (fileValueSecondary) {
      this.dataSource = [];
      var componentInstanceSecondary = this;
      (this.messageShowLoad = true, "done" === fileValueSecondary.file.status) && (fileValueSecondary.file.response.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
        componentInstanceSecondary.$message.destroy();
      }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
        componentInstanceSecondary.$message.destroy();
      }, 1000)));
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (recordData) {
      var componentInstanceTertiary = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordData.uuid;
      this.alarmStatus = recordData.alarm;
      this.recordStatus = recordData.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordData.RecordType;
      recordData.recordInterval == 0 && (recordData.recordInterval = 1);
      setTimeout(function () {
        componentInstanceTertiary.RegisterForm.setFieldsValue({
          NodeIDName: recordData.name,
          DataFlag: recordData.DataIdentification,
          NodeIDDataType: recordData.type,
          NodeIDAccessLevel: recordData.auth,
          dataUnit: recordData.unit,
          NodeIDDec: recordData.Description,
          ConversionExpression: recordData.conversionExpression
        });
        recordData.alarm == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataAlarm: recordData.alarm.toString(),
          AlarmLevel: recordData.alarmLevel.toString(),
          dataRecord: recordData.record.toString(),
          AlarmMessage: recordData.AlarmMessage,
          AlarmClearMessage: recordData.AlarmClearMessage
        }) : recordData.record == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataAlarm: recordData.alarm.toString(),
          dataRecord: recordData.record.toString(),
          dataRecordType: recordData.RecordType.toString(),
          dataRecordChargeValue: recordData.RecordDataCharge.toString(),
          dataRecordExactlyInterval: recordData.RecordDataTimely.toString(),
          dataRecordTime: recordData.recordInterval.toString()
        }) : componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataRecord: recordData.record.toString(),
          dataAlarm: recordData.alarm.toString()
        });
        componentInstanceTertiary.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var componentInstanceQuaternary = this;
      this.RegisterForm.validateFields(function (fieldValueSeptenary) {
        if (!fieldValueSeptenary) {
          var uuidRecord = {
            uuid: componentInstanceQuaternary.editingKey,
            muid: componentInstanceQuaternary.$route.params.uid,
            data: {
              name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
              DataIdentification: componentInstanceQuaternary.RegisterForm.getFieldValue("DataFlag"),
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
          uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", uuidRecord.data.RecordDataTimely = componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "");
          var currentValueTertiary = componentInstanceQuaternary;
          resolveValueTertiary(uuidRecord).then(function (response) {
            if (response.data.code == 2002) {
              var computedValue = toConsumableArray(currentValueTertiary.registerGroupDataSource),
                memberValueSecondary = computedValue.filter(function (entryItemSecondary) {
                  return currentValueTertiary.editingKey === entryItemSecondary.uuid;
                })[0];
              memberValueSecondary && (memberValueSecondary.name = currentValueTertiary.RegisterForm.getFieldValue("NodeIDName"), memberValueSecondary.DataIdentification = currentValueTertiary.RegisterForm.getFieldValue("DataFlag"), memberValueSecondary.auth = currentValueTertiary.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValueSecondary.type = currentValueTertiary.RegisterForm.getFieldValue("NodeIDDataType"), memberValueSecondary.unit = currentValueTertiary.RegisterForm.getFieldValue("dataUnit"), memberValueSecondary.conversionExpression = currentValueTertiary.RegisterForm.getFieldValue("ConversionExpression"), memberValueSecondary.alarm = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataAlarm")), memberValueSecondary.alarmLevel = parseInt(currentValueTertiary.RegisterForm.getFieldValue("AlarmLevel")), memberValueSecondary.AlarmMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmMessage"), memberValueSecondary.AlarmClearMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmClearMessage"), memberValueSecondary.record = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecord")), memberValueSecondary.RecordType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordType")), memberValueSecondary.recordInterval = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordTime")), memberValueSecondary.RecordDataCharge = currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", memberValueSecondary.RecordDataTimely = currentValueTertiary.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "", currentValueTertiary.registerGroupDataSource = computedValue);
              currentValueTertiary.$message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
              currentValueTertiary.RegisterVisible = false;
            } else currentValueTertiary.$message.error(currentValueTertiary.$t("dataModel.saveFailed"));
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
      var componentInstanceQuinary = this;
      componentInstanceQuinary.registerGroupDataSource = [];
      resolveValueQuaternary(muidRecord).then(function (responseSecondary) {
        componentInstanceQuinary.messageShowLoad = false;
        responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
      }).catch(function () {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var componentInstanceSenary = this;
      this.RegisterForm.validateFields(function (fieldValueOctonary) {
        if (!fieldValueOctonary) {
          componentInstanceSenary.messageShowLoad = true;
          var muidRecordSecondary = {
            muid: componentInstanceSenary.$route.params.uid,
            modeltype: 30,
            name: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDName"),
            DataIdentification: componentInstanceSenary.RegisterForm.getFieldValue("DataFlag"),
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
            RecordDataTimely: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? componentInstanceSenary.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "",
            Description: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstanceSenary.RegisterVisible = false;
          var currentValueQuaternary = componentInstanceSenary;
          resolveValue(muidRecordSecondary).then(function (responseTertiary) {
            currentValueQuaternary.messageShowLoad = false;
            responseTertiary.data.code == 2002 ? (currentValueQuaternary.NodeIdList(), currentValueQuaternary.$message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? currentValueQuaternary.$message.error(currentValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : currentValueQuaternary.$message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
          }).catch(function () {
            currentValueQuaternary.messageShowLoad = false;
            currentValueQuaternary.$message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (fieldValueNonary, fieldValueDenary) {
      var componentInstanceSeptenary = this;
      resolveValueSecondary({
        uuid: fieldValueNonary,
        muid: fieldValueDenary
      }).then(function (responseQuaternary) {
        responseQuaternary.data.code == 200 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.NodeIdList()) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/DLT645Model");
    },
    alarmCharge: function (fieldValueAuxiliary) {
      this.alarmStatus = parseInt(fieldValueAuxiliary);
      var componentInstanceOctonary = this;
      this.$nextTick(function () {
        componentInstanceOctonary.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (fieldValueAlternate) {
      this.recordStatus = parseInt(fieldValueAlternate);
    }
  }
};</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search{margin-bottom:54px}.fold{width:calc(100% - 216px);display:inline-block}.operator{margin-bottom:18px}@media screen and (max-width:900px){.fold{width:100%}}.editable-row-operations a{margin-right:8px}.ant-table-tbody>tr>td{padding:1px 1px}.ant-form-item{margin-bottom:5px}.ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}.DataType::-webkit-scrollbar{width:4px;height:4px}.DataType::-webkit-scrollbar-thumb{border-radius:10px;background-color:skyblue;background-image:-webkit-linear-gradient(45deg,rgba(255,255,255,.2) 25%,transparent 0,transparent 50%,rgba(255,255,255,.2) 0,rgba(255,255,255,.2) 75%,transparent 0,transparent)}.DataType::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 5px rgba(0,0,0,.2);box-shadow:inset 0 0 5px rgba(0,0,0,.2);background:#ededed;border-radius:10px}
</style>
