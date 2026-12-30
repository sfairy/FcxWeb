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
                <template v-for="(event201, event202) in registerGroupColumns">
                  <template>
                    <span :key="event202">
                      {{ $t(event201.slotName) }}</span>
                    </template>
                  </template>
                  <template #DataCategory="slotProps">
                    <template v-if="1==slotProps">
                      <span>
                        {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoXin") }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotProps">
                          <span>
                            {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoCe") }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==slotProps">
                              <span>
                                {{ " "+$t("dataModel.IEC104Model.DataCategoryMaiChong") }}</span>
                              </template>
                              <template v-else>
                                <template v-if="4==slotProps">
                                  <span>
                                    {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoKong") }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="5==slotProps">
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
                            <template #NodeIDDataType="slotProps">
                              <template v-if="8==slotProps">
                                <span>
                                  Int</span>
                                </template>
                                <template v-else>
                                  <template v-if="10==slotProps">
                                    <span>
                                      Float</span>
                                    </template>
                                    <template v-else>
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
                                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event199) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                              <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataFlag&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;DataFlag&quot;,{rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataFlag&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col span="12">
                                              <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataCategory&quot;)">
                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;DataCategory&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataCategory&quot;),whitespace:true}]}]" class="DataType" @change="DataCategoryAlarmCharge">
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
                                                      <template v-if="4==SelectDataCategory">
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataCategoryYaoKongType&quot;)">
                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;DataCategoryYaoKongType&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataCategoryYaoKongType&quot;),whitespace:true}]}]" class="DataType">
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
                                                              <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataCategoryYaoTiaoType&quot;)">
                                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;DataCategoryYaoTiaoType&quot;,{initialValue:&quot;3&quot;,rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataCategoryYaoTiaoType&quot;),whitespace:true}]}]" class="DataType" @change="DataCategoryYaoTiaoGuiYiCharge">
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
                                                                    <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED&quot;)">
                                                                      <a-tooltip placement="top">
                                                                        <template>
                                                                          <span>
                                                                            {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED") }}</span>
                                                                          </template>
                                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;DataCategoryYaoTiaoGuiYiED&quot;,{initialValue:&quot;32768&quot;,rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED&quot;)}]}]">
                                                                          </a-input>
                                                                        </a-tooltip>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                  <a-col span="12">
                                                                    <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;)">
                                                                      <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataType&quot;,{initialValue:&quot;10&quot;,rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;),whitespace:true}]}]" class="DataType">
                                                                        <a-select-option value="8">
                                                                          Int</a-select-option>
                                                                          <a-select-option value="10">
                                                                            Float</a-select-option>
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
                                                                                      <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAlarm&quot;,{initialValue:&quot;0&quot;,rules:[{required:true,message:$t(&quot;dataModel.editData.dataAlarm&quot;)}]}]" @change="alarmCharge">
                                                                                        <a-select-option value="1">
                                                                                          {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                          <a-select-option value="0">
                                                                                            {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                          </a-select>
                                                                                        </a-tooltip>
                                                                                      </a-form-item>
                                                                                    </a-col>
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
                                                                                                          <a-button key="back" @click="(event205) => { RegisterVisible=false; }">
                                                                                                            {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                          </div>
                                                                                                        </a-drawer>
                                                                                                      </div>
</template>

<script>import * as module_4 from "@/utils/modules/2909.js";
import * as module_5 from "@/utils/runtime/c7eb.js";
import * as module_6 from "@/utils/modules/53ca.js";
import * as module_7 from "@/utils/runtime/1da1.js";
import * as module_8 from "@/constants/routes.js";
import * as module_9 from "@/api/services/b775.js";
import * as module_18 from "@/utils/modules/e39e.js";
import * as module_21 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_1b7d from "@/constants/modules/1b7d.js";
function fn10(param45) {
  return fn11.apply(this, arguments);
}
function fn11() {
  return (fn11 = module_7.a(module_5.a().mark(function fn48(param47) {
    return module_5.a().wrap(function (param51) {
      for (;;) switch (param51.prev = param51.next) {
        case 0:
          return param51.abrupt("return", module_9.g(module_8.IEC104MODELNODEIDADD, module_9.b.POST, param47));
        case 1:
        case "end":
          return param51.stop();
      }
    }, fn48);
  }))).apply(this, arguments);
}
function fn12(param53) {
  return fn13.apply(this, arguments);
}
function fn13() {
  return (fn13 = module_7.a(module_5.a().mark(function fn56(param55) {
    return module_5.a().wrap(function (param59) {
      for (;;) switch (param59.prev = param59.next) {
        case 0:
          return param59.abrupt("return", module_9.g(module_8.IEC104MODELNODEIDDEL, module_9.b.POST, param55));
        case 1:
        case "end":
          return param59.stop();
      }
    }, fn56);
  }))).apply(this, arguments);
}
function fn14(param61) {
  return fn15.apply(this, arguments);
}
function fn15() {
  return (fn15 = module_7.a(module_5.a().mark(function fn64(param63) {
    return module_5.a().wrap(function (param67) {
      for (;;) switch (param67.prev = param67.next) {
        case 0:
          return param67.abrupt("return", module_9.g(module_8.IEC104MODELNODEIDEDIT, module_9.b.POST, param63));
        case 1:
        case "end":
          return param67.stop();
      }
    }, fn64);
  }))).apply(this, arguments);
}
function fn16(param69) {
  return fn17.apply(this, arguments);
}
function fn17() {
  return (fn17 = module_7.a(module_5.a().mark(function fn72(param71) {
    return module_5.a().wrap(function (param75) {
      for (;;) switch (param75.prev = param75.next) {
        case 0:
          return param75.abrupt("return", module_9.g(module_8.IEC104MODELNODEIDLIST, module_9.b.POST, param71));
        case 1:
        case "end":
          return param75.stop();
      }
    }, fn72);
  }))).apply(this, arguments);
}
var list19 = [];
export default {
  name: "IEC104ModelNodeID",
  data: function () {
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
      importUrl: module_8.ImportNodeID + "/" + this.$route.params.uid,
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
          callback: function (param77) {
            switch (param77) {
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
        "权限(ReadOnly,ReadWrite)": "auth",
        "类型": {
          field: "type",
          callback: function (param79) {
            switch (param79) {
              case "8":
                return "Int";
              case "10":
                return "Float";
            }
          }
        },
        "单位": "unit",
        "转换关系": "conversionExpression",
        "是否告警(是,否)": {
          field: "alarm",
          callback: function (param81) {
            switch (param81) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param83) {
            switch (param83) {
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
          callback: function (param85) {
            switch (param85) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param87) {
            switch (param87) {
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
      exportName: "IEC104数据模板",
      localUpgradeUrl: module_8.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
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
      dataSource: list19,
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
      var vm89 = this;
      return module_7.a(module_5.a().mark(function fn91() {
        var local92;
        return module_5.a().wrap(function (param95) {
          for (;;) switch (param95.prev = param95.next) {
            case 0:
              return local92 = vm89.registerGroupDataSource.map(function (param97) {
                var record98 = {};
                for (var local99 in vm89.json_fields_cn) {
                  var local100 = vm89.json_fields_cn[local99];
                  if ("string" == typeof local100) record98[local99] = param97[local100];else {
                    if ("object" === module_6.a(local100) && local100.field) {
                      var local101 = param97[local100.field];
                      local100.callback ? record98[local99] = local100.callback(local101) : record98[local99] = local101;
                    }
                  }
                }
                return record98;
              }), param95.next = 3, module_18.b(local92, vm89.json_fields_cn, vm89.exportName, "", false);
            case 3:
            case "end":
              return param95.stop();
          }
        }, fn91);
      }))();
    },
    isSpec: function (param107) {
      return /[~!@#$%^&*<>|'-]/gi.test(param107);
    },
    isValidateTxtNonSpec: function (param109, param110, param111) {
      if (null != param110 && "" !== param110) {
        var local112 = param110.charAt(0);
        this.isSpec(param110) || -1 !== param110.indexOf(" ") || !isNaN(parseFloat(local112)) && isFinite(local112) ? param111(new Error(this.$t("status.noSpecialCharOrSpace"))) : param111();
      } else param111();
    },
    chargeDataRecordType: function (param117) {
      this.DataRecordType = parseInt(param117);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function (param119) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param119.file.status) {
        var local120 = param119.file.response;
        this.$message.destroy();
        local120.Code == 0 ? (this.$message.success("".concat(param119.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local120.Code ? this.$message.error("".concat(param119.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param119.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param119.file.status;
      this.messageShowLoad = false;
    },
    nodeidImport: function (param123) {
      this.dataSource = [];
      var vm124 = this;
      (this.messageShowLoad = true, "done" === param123.file.status) && (param123.file.response.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
        vm124.$message.destroy();
      }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
        vm124.$message.destroy();
      }, 1000)));
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param127) {
      var vm128 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param127.uuid;
      this.alarmStatus = param127.alarm;
      this.recordStatus = param127.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param127.RecordType;
      this.SelectDataCategory = param127.DataCategory;
      this.DataCategoryYaoTiaoType = param127.DataCategoryYaoTiaoType;
      param127.recordInterval == 0 && (param127.recordInterval = 1);
      setTimeout(function () {
        vm128.RegisterForm.setFieldsValue({
          NodeIDName: param127.name,
          DataFlag: param127.DataPoint.toString(),
          DataCategory: param127.DataCategory.toString(),
          NodeIDDataType: param127.type,
          NodeIDAccessLevel: param127.auth,
          dataUnit: param127.unit,
          NodeIDDec: param127.Description,
          DataCategoryYaoKongType: param127.DataCategoryYaoKongType ? param127.DataCategoryYaoKongType.toString() : "1",
          DataCategoryYaoTiaoType: param127.DataCategoryYaoTiaoType ? param127.DataCategoryYaoTiaoType.toString() : "2",
          DataCategoryYaoTiaoGuiYiED: param127.DataCategoryYaoTiaoGuiYiED ? param127.DataCategoryYaoTiaoGuiYiED.toString() : "32768",
          ConversionExpression: param127.conversionExpression
        });
        param127.alarm == 1 ? vm128.RegisterForm.setFieldsValue({
          dataAlarm: param127.alarm.toString(),
          AlarmLevel: param127.alarmLevel.toString(),
          dataRecord: param127.record.toString(),
          AlarmMessage: param127.AlarmMessage,
          AlarmClearMessage: param127.AlarmClearMessage
        }) : param127.record == 1 ? vm128.RegisterForm.setFieldsValue({
          dataAlarm: param127.alarm.toString(),
          dataRecord: param127.record.toString(),
          dataRecordType: param127.RecordType.toString(),
          dataRecordChargeValue: param127.RecordDataCharge.toString(),
          dataRecordTime: param127.recordInterval.toString()
        }) : vm128.RegisterForm.setFieldsValue({
          dataRecord: param127.record.toString(),
          dataAlarm: param127.alarm.toString()
        });
        vm128.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm131 = this;
      this.RegisterForm.validateFields(function (param133) {
        if (!param133) {
          var record134 = {
            uuid: vm131.editingKey,
            muid: vm131.$route.params.uid,
            data: {
              name: vm131.RegisterForm.getFieldValue("NodeIDName"),
              DataPoint: parseInt(vm131.RegisterForm.getFieldValue("DataFlag")),
              DataCategory: parseInt(vm131.RegisterForm.getFieldValue("DataCategory")),
              DataCategoryYaoKongType: parseInt(vm131.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(vm131.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
              DataCategoryYaoTiaoType: parseInt(vm131.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(vm131.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
              DataCategoryYaoTiaoGuiYiED: parseInt(vm131.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(vm131.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
              auth: vm131.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm131.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: vm131.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: vm131.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm131.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm131.RegisterForm.getFieldValue("dataRecord")),
              Description: vm131.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record134.data.alarm == 1 && (record134.data.alarmLevel = parseInt(vm131.RegisterForm.getFieldValue("AlarmLevel")), record134.data.AlarmMessage = vm131.RegisterForm.getFieldValue("AlarmMessage"), record134.data.AlarmClearMessage = vm131.RegisterForm.getFieldValue("AlarmClearMessage"));
          record134.data.record == 1 && (record134.data.recordInterval = parseInt(vm131.RegisterForm.getFieldValue("dataRecordTime")), record134.data.RecordType = parseInt(vm131.RegisterForm.getFieldValue("dataRecordType")), record134.data.recordInterval = parseInt(vm131.RegisterForm.getFieldValue("dataRecordTime")), record134.data.RecordDataCharge = vm131.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm131.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var local135 = vm131;
          fn14(record134).then(function (param139) {
            if (param139.data.code == 2002) {
              var local140 = module_4.a(local135.registerGroupDataSource),
                local141 = local140.filter(function (param145) {
                  return local135.editingKey === param145.uuid;
                })[0];
              local141 && (local141.name = local135.RegisterForm.getFieldValue("NodeIDName"), local141.DataPoint = local135.RegisterForm.getFieldValue("DataFlag"), local141.DataCategory = local135.RegisterForm.getFieldValue("DataCategory"), local141.DataCategoryYaoKongType = local135.RegisterForm.getFieldValue("DataCategoryYaoKongType"), local141.DataCategoryYaoTiaoType = local135.RegisterForm.getFieldValue("DataCategoryYaoTiaoType"), local141.DataCategoryYaoTiaoGuiYiED = local135.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED"), local141.auth = local135.RegisterForm.getFieldValue("NodeIDAccessLevel"), local141.type = local135.RegisterForm.getFieldValue("NodeIDDataType"), local141.unit = local135.RegisterForm.getFieldValue("dataUnit"), local141.conversionExpression = local135.RegisterForm.getFieldValue("ConversionExpression"), local141.alarm = parseInt(local135.RegisterForm.getFieldValue("dataAlarm")), local141.alarmLevel = parseInt(local135.RegisterForm.getFieldValue("AlarmLevel")), local141.AlarmMessage = local135.RegisterForm.getFieldValue("AlarmMessage"), local141.AlarmClearMessage = local135.RegisterForm.getFieldValue("AlarmClearMessage"), local141.record = parseInt(local135.RegisterForm.getFieldValue("dataRecord")), local141.RecordType = parseInt(local135.RegisterForm.getFieldValue("dataRecordType")), local141.recordInterval = parseInt(local135.RegisterForm.getFieldValue("dataRecordTime")), local141.RecordDataCharge = local135.RegisterForm.getFieldValue("dataRecordChargeValue") ? local135.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local135.registerGroupDataSource = local140);
              local135.$message.success(local135.$t("dataModel.saveSuccess"));
              local135.RegisterVisible = false;
            } else local135.$message.error(local135.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record147 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm148 = this;
      vm148.registerGroupDataSource = [];
      fn16(record147).then(function (param151) {
        vm148.messageShowLoad = false;
        param151.data.code == 0 && (vm148.registerGroupDataSource = param151.data.list);
      }).catch(function () {
        vm148.messageShowLoad = false;
        vm148.$message.error(vm148.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm153 = this;
      this.RegisterForm.validateFields(function (param155) {
        if (!param155) {
          vm153.messageShowLoad = true;
          var record156 = {
            muid: vm153.$route.params.uid,
            modeltype: 40,
            name: vm153.RegisterForm.getFieldValue("NodeIDName"),
            DataPoint: parseInt(vm153.RegisterForm.getFieldValue("DataFlag")),
            DataCategory: parseInt(vm153.RegisterForm.getFieldValue("DataCategory")),
            DataCategoryYaoKongType: parseInt(vm153.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(vm153.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
            DataCategoryYaoTiaoType: parseInt(vm153.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(vm153.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
            DataCategoryYaoTiaoGuiYiED: parseInt(vm153.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(vm153.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
            auth: vm153.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm153.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm153.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm153.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm153.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm153.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm153.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm153.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm153.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm153.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm153.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm153.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm153.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm153.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm153.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm153.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm153.RegisterVisible = false;
          var local157 = vm153;
          fn10(record156).then(function (param161) {
            local157.messageShowLoad = false;
            param161.data.code == 2002 ? (local157.NodeIdList(), local157.$message.success(local157.$t("dataModel.saveSuccess"))) : param161.data.code == 2001 ? local157.$message.error(local157.$t("dataModel.IEC104Model.IsErrorExist")) : local157.$message.error(local157.$t("dataModel.saveFailed"));
          }).catch(function () {
            local157.messageShowLoad = false;
            local157.$message.error(local157.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param163, param164) {
      var vm165 = this;
      fn12({
        uuid: param163,
        muid: param164
      }).then(function (param169) {
        param169.data.code == 200 ? (vm165.$message.success(vm165.$t("dataModel.deleteSuccess")), vm165.NodeIdList()) : vm165.$message.error(vm165.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/IEC104Model");
    },
    alarmCharge: function (param171) {
      this.alarmStatus = parseInt(param171);
      var vm172 = this;
      this.$nextTick(function () {
        vm172.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    DataCategoryAlarmCharge: function (param175) {
      this.SelectDataCategory = parseInt(param175);
    },
    DataCategoryYaoTiaoGuiYiCharge: function (param177) {
      this.DataCategoryYaoTiaoType = parseInt(param177);
    },
    recordCharge: function (param179) {
      this.recordStatus = parseInt(param179);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-76621bd9.css"></style>
