<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event185) => { RegisterVisible=true,isEdit=false; }">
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
            <a-button type="link" @click="(event187) => (onBlackCLK())">
              <a-icon type="backward">
              </a-icon>
              {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
            </a-space>
            <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
              <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                <template v-for="(event199, event200) in registerGroupColumns">
                  <template>
                    <span :key="event200">
                      {{ $t(event199.slotName) }}</span>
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
                                                      <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event197) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                                                                                              <a-select-option value="4">
                                                                                                                {{ $t("dataModel.dataRecordExactly") }}</a-select-option>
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
                                                                                                        <template v-if="recordStatus&&4==DataRecordType">
                                                                                                          <a-col span="12">
                                                                                                            <a-form-item :label="$t(&quot;dataModel.dataRecordExactlyInterval&quot;)">
                                                                                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecordExactlyInterval&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordExactlyInterval&quot;)}],initialValue:&quot;5&quot;}]">
                                                                                                                <a-select-option value="1">
                                                                                                                  {{ $t("dataModel.dataRecordExactly5") }}</a-select-option>
                                                                                                                  <a-select-option value="2">
                                                                                                                    {{ $t("dataModel.dataRecordExactly10") }}</a-select-option>
                                                                                                                    <a-select-option value="3">
                                                                                                                      {{ $t("dataModel.dataRecordExactly15") }}</a-select-option>
                                                                                                                      <a-select-option value="4">
                                                                                                                        {{ $t("dataModel.dataRecordExactly30") }}</a-select-option>
                                                                                                                        <a-select-option value="5">
                                                                                                                          {{ $t("dataModel.dataRecordExactly60") }}</a-select-option>
                                                                                                                        </a-select>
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
                                                                                                              <a-button key="back" @click="(event203) => { RegisterVisible=false; }">
                                                                                                                {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                              </div>
                                                                                                            </a-drawer>
                                                                                                          </div>
</template>

<script>import * as module_10 from "@/utils/modules/2909.js";
import * as module_11 from "@/utils/runtime/c7eb.js";
import * as module_12 from "@/utils/modules/53ca.js";
import * as module_13 from "@/utils/runtime/1da1.js";
import * as module_14 from "@/constants/routes.js";
import * as module_15 from "@/api/services/b775.js";
import * as module_24 from "@/utils/modules/e39e.js";
import * as module_27 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_bd2f from "@/constants/modules/bd2f.js";
function fn16(param51) {
  return fn17.apply(this, arguments);
}
function fn17() {
  return (fn17 = module_13.a(module_11.a().mark(function fn54(param53) {
    return module_11.a().wrap(function (param57) {
      for (;;) switch (param57.prev = param57.next) {
        case 0:
          return param57.abrupt("return", module_15.g(module_14.DLT645MODELNODEIDADD, module_15.b.POST, param53));
        case 1:
        case "end":
          return param57.stop();
      }
    }, fn54);
  }))).apply(this, arguments);
}
function fn18(param59) {
  return fn19.apply(this, arguments);
}
function fn19() {
  return (fn19 = module_13.a(module_11.a().mark(function fn62(param61) {
    return module_11.a().wrap(function (param65) {
      for (;;) switch (param65.prev = param65.next) {
        case 0:
          return param65.abrupt("return", module_15.g(module_14.DLT645MODELNODEIDDEL, module_15.b.POST, param61));
        case 1:
        case "end":
          return param65.stop();
      }
    }, fn62);
  }))).apply(this, arguments);
}
function fn20(param67) {
  return fn21.apply(this, arguments);
}
function fn21() {
  return (fn21 = module_13.a(module_11.a().mark(function fn70(param69) {
    return module_11.a().wrap(function (param73) {
      for (;;) switch (param73.prev = param73.next) {
        case 0:
          return param73.abrupt("return", module_15.g(module_14.DLT645MODELNODEIDEDIT, module_15.b.POST, param69));
        case 1:
        case "end":
          return param73.stop();
      }
    }, fn70);
  }))).apply(this, arguments);
}
function fn22(param75) {
  return fn23.apply(this, arguments);
}
function fn23() {
  return (fn23 = module_13.a(module_11.a().mark(function fn78(param77) {
    return module_11.a().wrap(function (param81) {
      for (;;) switch (param81.prev = param81.next) {
        case 0:
          return param81.abrupt("return", module_15.g(module_14.DLT645MODELNODEIDLIST, module_15.b.POST, param77));
        case 1:
        case "end":
          return param81.stop();
      }
    }, fn78);
  }))).apply(this, arguments);
}
var list25 = [];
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
      importUrl: module_14.ImportNodeID + "/" + this.$route.params.uid,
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
          callback: function (param83) {
            switch (param83) {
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
          callback: function (param85) {
            switch (param85) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param87) {
            switch (param87) {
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
          callback: function (param89) {
            switch (param89) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param91) {
            switch (param91) {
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
      localUpgradeUrl: module_14.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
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
      dataSource: list25,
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
      var vm93 = this;
      return module_13.a(module_11.a().mark(function fn95() {
        var local96;
        return module_11.a().wrap(function (param99) {
          for (;;) switch (param99.prev = param99.next) {
            case 0:
              return local96 = vm93.registerGroupDataSource.map(function (param101) {
                var record102 = {};
                for (var local103 in vm93.json_fields_cn) {
                  var local104 = vm93.json_fields_cn[local103];
                  if ("string" == typeof local104) record102[local103] = param101[local104];else {
                    if ("object" === module_12.a(local104) && local104.field) {
                      var local105 = param101[local104.field];
                      local104.callback ? record102[local103] = local104.callback(local105) : record102[local103] = local105;
                    }
                  }
                }
                return record102;
              }), param99.next = 3, module_24.b(local96, vm93.json_fields_cn, vm93.exportName, "", false);
            case 3:
            case "end":
              return param99.stop();
          }
        }, fn95);
      }))();
    },
    isSpec: function (param111) {
      return /[~!@#$%^&*<>|'-]/gi.test(param111);
    },
    isValidateTxtNonSpec: function (param113, param114, param115) {
      if (null != param114 && "" !== param114) {
        var local116 = param114.charAt(0);
        this.isSpec(param114) || -1 !== param114.indexOf(" ") || !isNaN(parseFloat(local116)) && isFinite(local116) ? param115(new Error(this.$t("status.noSpecialCharOrSpace"))) : param115();
      } else param115();
    },
    localUpgradeCharge: function (param121) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param121.file.status) {
        var local122 = param121.file.response;
        this.$message.destroy();
        local122.Code == 0 ? (this.$message.success("".concat(param121.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local122.Code ? this.$message.error("".concat(param121.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param121.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param121.file.status;
      this.messageShowLoad = false;
    },
    chargeDataRecordType: function (param125) {
      this.DataRecordType = parseInt(param125);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    nodeidImport: function (param127) {
      this.dataSource = [];
      var vm128 = this;
      (this.messageShowLoad = true, "done" === param127.file.status) && (param127.file.response.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
        vm128.$message.destroy();
      }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
        vm128.$message.destroy();
      }, 1000)));
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param131) {
      var vm132 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param131.uuid;
      this.alarmStatus = param131.alarm;
      this.recordStatus = param131.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param131.RecordType;
      param131.recordInterval == 0 && (param131.recordInterval = 1);
      setTimeout(function () {
        vm132.RegisterForm.setFieldsValue({
          NodeIDName: param131.name,
          DataFlag: param131.DataIdentification,
          NodeIDDataType: param131.type,
          NodeIDAccessLevel: param131.auth,
          dataUnit: param131.unit,
          NodeIDDec: param131.Description,
          ConversionExpression: param131.conversionExpression
        });
        param131.alarm == 1 ? vm132.RegisterForm.setFieldsValue({
          dataAlarm: param131.alarm.toString(),
          AlarmLevel: param131.alarmLevel.toString(),
          dataRecord: param131.record.toString(),
          AlarmMessage: param131.AlarmMessage,
          AlarmClearMessage: param131.AlarmClearMessage
        }) : param131.record == 1 ? vm132.RegisterForm.setFieldsValue({
          dataAlarm: param131.alarm.toString(),
          dataRecord: param131.record.toString(),
          dataRecordType: param131.RecordType.toString(),
          dataRecordChargeValue: param131.RecordDataCharge.toString(),
          dataRecordExactlyInterval: param131.RecordDataTimely.toString(),
          dataRecordTime: param131.recordInterval.toString()
        }) : vm132.RegisterForm.setFieldsValue({
          dataRecord: param131.record.toString(),
          dataAlarm: param131.alarm.toString()
        });
        vm132.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm135 = this;
      this.RegisterForm.validateFields(function (param137) {
        if (!param137) {
          var record138 = {
            uuid: vm135.editingKey,
            muid: vm135.$route.params.uid,
            data: {
              name: vm135.RegisterForm.getFieldValue("NodeIDName"),
              DataIdentification: vm135.RegisterForm.getFieldValue("DataFlag"),
              auth: vm135.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm135.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: vm135.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: vm135.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm135.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm135.RegisterForm.getFieldValue("dataRecord")),
              Description: vm135.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record138.data.alarm == 1 && (record138.data.alarmLevel = parseInt(vm135.RegisterForm.getFieldValue("AlarmLevel")), record138.data.AlarmMessage = vm135.RegisterForm.getFieldValue("AlarmMessage"), record138.data.AlarmClearMessage = vm135.RegisterForm.getFieldValue("AlarmClearMessage"));
          record138.data.record == 1 && (record138.data.recordInterval = parseInt(vm135.RegisterForm.getFieldValue("dataRecordTime")), record138.data.RecordType = parseInt(vm135.RegisterForm.getFieldValue("dataRecordType")), record138.data.recordInterval = parseInt(vm135.RegisterForm.getFieldValue("dataRecordTime")), record138.data.RecordDataCharge = vm135.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm135.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", record138.data.RecordDataTimely = vm135.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? vm135.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "");
          var local139 = vm135;
          fn20(record138).then(function (param143) {
            if (param143.data.code == 2002) {
              var local144 = module_10.a(local139.registerGroupDataSource),
                local145 = local144.filter(function (param149) {
                  return local139.editingKey === param149.uuid;
                })[0];
              local145 && (local145.name = local139.RegisterForm.getFieldValue("NodeIDName"), local145.DataIdentification = local139.RegisterForm.getFieldValue("DataFlag"), local145.auth = local139.RegisterForm.getFieldValue("NodeIDAccessLevel"), local145.type = local139.RegisterForm.getFieldValue("NodeIDDataType"), local145.unit = local139.RegisterForm.getFieldValue("dataUnit"), local145.conversionExpression = local139.RegisterForm.getFieldValue("ConversionExpression"), local145.alarm = parseInt(local139.RegisterForm.getFieldValue("dataAlarm")), local145.alarmLevel = parseInt(local139.RegisterForm.getFieldValue("AlarmLevel")), local145.AlarmMessage = local139.RegisterForm.getFieldValue("AlarmMessage"), local145.AlarmClearMessage = local139.RegisterForm.getFieldValue("AlarmClearMessage"), local145.record = parseInt(local139.RegisterForm.getFieldValue("dataRecord")), local145.RecordType = parseInt(local139.RegisterForm.getFieldValue("dataRecordType")), local145.recordInterval = parseInt(local139.RegisterForm.getFieldValue("dataRecordTime")), local145.RecordDataCharge = local139.RegisterForm.getFieldValue("dataRecordChargeValue") ? local139.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local145.RecordDataTimely = local139.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? local139.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "", local139.registerGroupDataSource = local144);
              local139.$message.success(local139.$t("dataModel.saveSuccess"));
              local139.RegisterVisible = false;
            } else local139.$message.error(local139.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record151 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm152 = this;
      vm152.registerGroupDataSource = [];
      fn22(record151).then(function (param155) {
        vm152.messageShowLoad = false;
        param155.data.code == 0 && (vm152.registerGroupDataSource = param155.data.list);
      }).catch(function () {
        vm152.messageShowLoad = false;
        vm152.$message.error(vm152.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm157 = this;
      this.RegisterForm.validateFields(function (param159) {
        if (!param159) {
          vm157.messageShowLoad = true;
          var record160 = {
            muid: vm157.$route.params.uid,
            modeltype: 30,
            name: vm157.RegisterForm.getFieldValue("NodeIDName"),
            DataIdentification: vm157.RegisterForm.getFieldValue("DataFlag"),
            auth: vm157.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm157.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm157.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm157.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm157.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm157.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm157.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm157.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm157.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm157.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm157.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm157.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm157.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm157.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm157.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            RecordDataTimely: vm157.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? vm157.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "",
            Description: vm157.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm157.RegisterVisible = false;
          var local161 = vm157;
          fn16(record160).then(function (param165) {
            local161.messageShowLoad = false;
            param165.data.code == 2002 ? (local161.NodeIdList(), local161.$message.success(local161.$t("dataModel.saveSuccess"))) : param165.data.code == 2001 ? local161.$message.error(local161.$t("dataModel.modbusModel.RegisterExist")) : local161.$message.error(local161.$t("dataModel.saveFailed"));
          }).catch(function () {
            local161.messageShowLoad = false;
            local161.$message.error(local161.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param167, param168) {
      var vm169 = this;
      fn18({
        uuid: param167,
        muid: param168
      }).then(function (param173) {
        param173.data.code == 200 ? (vm169.$message.success(vm169.$t("dataModel.deleteSuccess")), vm169.NodeIdList()) : vm169.$message.error(vm169.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/DLT645Model");
    },
    alarmCharge: function (param175) {
      this.alarmStatus = parseInt(param175);
      var vm176 = this;
      this.$nextTick(function () {
        vm176.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param179) {
      this.recordStatus = parseInt(param179);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-96e306ba.css"></style>
