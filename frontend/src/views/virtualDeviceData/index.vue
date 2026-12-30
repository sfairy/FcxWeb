<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event153) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.RESTFulData.AddModelData") }}</a-button>
        <a-button type="link" @click="handleExport">
          <a-icon type="export">
          </a-icon>
          {{ $t("dataModel.export") }}</a-button>
          <a-upload accept=".xlsx" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
            <a-button type="link">
              <a-icon type="import">
              </a-icon>
              {{ " "+$t("dataModel.import")+" " }}</a-button>
            </a-upload>
            <a-button type="default" @click="(event155) => (onBlackCLK())">
              <a-icon type="backward">
              </a-icon>
              {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
            </a-space>
            <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
              <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                <template v-for="(event197, event198) in registerGroupColumns">
                  <template>
                    <span :key="event198">
                      {{ $t(event197.slotName) }}</span>
                    </template>
                  </template>
                  <template #filterDropdown="slotProps">
                    <div style="padding: 8px">
                      <a-input :placeholder="&quot;Search &quot;.concat(value162.dataIndex)" :value="value159[0]" v-ant-ref="function(event169){return searchInput=event169;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event171) => (value158(event171.target.value?[event171.target.value]:[]))" @pressEnter="() => (handleSearch(value159,value160,dataIndex))">
                      </a-input>
                      <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value159,value160,dataIndex))">
                        {{ " "+$t("readData.Search")+" " }}</a-button>
                        <a-button size="small" style="width: 90px" @click="() => (handleReset(value161))">
                          {{ " "+$t("readData.Reset")+" " }}</a-button>
                        </div>
                      </template>
                      <template #filterIcon="slotProps">
                        <a-icon :style="{color:slotProps?&quot;#108ee9&quot;:void 0}" type="search">
                        </a-icon>
                      </template>
                      <template #oidName="slotProps">
                        <template v-if="searchText&&searchedColumn===slotMeta.dataIndex">
                          <span>
                            <template v-for="(event183, event184) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                              <template v-if="event183.toLowerCase()===searchText.toLowerCase()">
                                <mark :key="event184" class="highlight">
                                  {{ $t(event183) }}</mark>
                                </template>
                                <template v-else>
                                  {{ $t(event183) }}</template>
                                </template>
                              </span>
                            </template>
                            <template v-else>
                              {{ " "+$t(slotProps)+" " }}</template>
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
                                                                <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event195) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                                                                                                          <a-button key="back" @click="(event201) => { RegisterVisible=false; }">
                                                                                                                            {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                                          </div>
                                                                                                                        </a-drawer>
                                                                                                                      </div>
</template>

<script>import * as module_4 from "@/utils/modules/2909.js";
import * as module_5 from "@/utils/runtime/c7eb.js";
import * as module_6 from "@/utils/modules/53ca.js";
import * as module_7 from "@/utils/runtime/1da1.js";
import * as module_8 from "@/api/services/684f.js";
import * as module_9 from "@/constants/routes.js";
import * as module_10 from "@/utils/modules/e39e.js";
import * as module_13 from "@/utils/modules/2877.js";
import * as __inline_684f from "@/api/services/684f.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_17623 from "@/constants/modules/17623.js";
var list11 = [];
export default {
  name: "VirtualDeviceDataList",
  data: function () {
    var vm29 = this;
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      localUpgradeUrl: module_9.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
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
          callback: function (param31) {
            return vm29.getDataTypeText(param31);
          }
        },
        "读写权限": "auth",
        "数据单位": "unit",
        "转换表达式": "conversionExpression",
        "是否告警": {
          field: "alarm",
          callback: function (param33) {
            return vm29.getYesNoText(param33);
          }
        },
        "告警等级": {
          field: "alarmLevel",
          callback: function (param35) {
            return vm29.getAlarmLevelText(param35);
          }
        },
        "告警显示信息": "AlarmMessage",
        "告警消除信息": "AlarmClearMessage",
        "是否存储": {
          field: "record",
          callback: function (param37) {
            return vm29.getYesNoText(param37);
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param39) {
            return vm29.getRecordTypeText(param39);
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
        onFilter: function (param41, param42) {
          return param42.name.toString().toLowerCase().includes(param41.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param45) {
          param45 && setTimeout(function () {
            vm29.searchInput.focus();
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
      dataSource: list11,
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
      var vm47 = this;
      return module_7.a(module_5.a().mark(function fn49() {
        var local50;
        return module_5.a().wrap(function (param53) {
          for (;;) switch (param53.prev = param53.next) {
            case 0:
              return local50 = vm47.registerGroupDataSource.map(function (param55) {
                var record56 = {};
                for (var local57 in vm47.json_fields_cn) {
                  var local58 = vm47.json_fields_cn[local57];
                  if ("string" == typeof local58) record56[local57] = param55[local58];else {
                    if ("object" === module_6.a(local58) && local58.field) {
                      var local59 = param55[local58.field];
                      record56[local57] = local58.callback ? local58.callback(local59) : local59;
                    }
                  }
                }
                return record56["模型类型(勿修改)"] = 480, record56;
              }), param53.next = 3, module_10.b(local50, vm47.json_fields_cn, vm47.exportName, "", false);
            case 3:
            case "end":
              return param53.stop();
          }
        }, fn49);
      }))();
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function (param65) {
      if (this.messageShowLoad = true, "done" === param65.file.status) {
        var local66 = param65.file.response;
        this.$message.destroy();
        local66.Code == 0 ? (this.$message.success("".concat(param65.file.name, " ") + this.$t("dataModel.importSuccess")), this.RESTFulDataList()) : -2 == local66.Code ? this.$message.error("".concat(param65.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param65.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === param65.file.status) return;
      }
      this.messageShowLoad = false;
    },
    getDataTypeText: function (param69) {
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
      }[param69 && param69.toString()] || param69;
    },
    getYesNoText: function (param71) {
      return parseInt(param71, 10) === 1 ? "是" : "否";
    },
    getAlarmLevelText: function (param73) {
      return {
        0: "提示",
        1: "次要",
        2: "重要",
        3: "严重",
        4: "致命"
      }[parseInt(param73, 10)] || "提示";
    },
    getRecordTypeText: function (param75) {
      return {
        0: "变化存储",
        1: "定时存储",
        2: "即时存储"
      }[parseInt(param75, 10)] || "变化存储";
    },
    isSpec: function (param77) {
      return /[~!@#$%^&*<>|'-]/gi.test(param77);
    },
    isValidateTxtNonSpec: function (param79, param80, param81) {
      if (null != param80 && "" !== param80) {
        var local82 = param80.charAt(0);
        this.isSpec(param80) || -1 !== param80.indexOf(" ") || !isNaN(parseFloat(local82)) && isFinite(local82) ? param81(new Error(this.$t("status.noSpecialCharOrSpace"))) : param81();
      } else param81();
    },
    handleSearch: function (param87, param88, param89) {
      param88();
      this.searchText = param87[0];
      this.searchedColumn = param89;
    },
    handleReset: function (param93) {
      param93();
      this.searchText = "";
    },
    chargeDataRecordType: function (param95) {
      this.DataRecordType = parseInt(param95);
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param97) {
      var vm98 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param97.uuid;
      this.alarmStatus = param97.alarm;
      this.recordStatus = param97.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param97.RecordType;
      param97.recordInterval == 0 && (param97.recordInterval = 1);
      setTimeout(function () {
        vm98.RegisterForm.setFieldsValue({
          NodeIDName: param97.name,
          NodeIDPath: param97.NodeIDPath,
          NodeIDDataType: param97.type,
          NodeIDAccessLevel: param97.auth,
          dataUnit: param97.unit,
          ConversionExpression: param97.conversionExpression
        });
        param97.alarm == 1 ? vm98.RegisterForm.setFieldsValue({
          dataAlarm: param97.alarm.toString(),
          AlarmLevel: param97.alarmLevel.toString(),
          dataRecord: param97.record.toString(),
          AlarmMessage: param97.AlarmMessage,
          AlarmClearMessage: param97.AlarmClearMessage
        }) : param97.record == 1 ? vm98.RegisterForm.setFieldsValue({
          dataAlarm: param97.alarm.toString(),
          dataRecord: param97.record.toString(),
          dataRecordType: param97.RecordType.toString(),
          dataRecordChargeValue: param97.RecordDataCharge.toString(),
          dataRecordTime: param97.recordInterval.toString()
        }) : vm98.RegisterForm.setFieldsValue({
          dataRecord: param97.record.toString(),
          dataAlarm: param97.alarm.toString()
        });
        vm98.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm101 = this;
      this.RegisterForm.validateFields(function (param103) {
        if (!param103) {
          var record104 = {
            uuid: vm101.editingKey,
            muid: vm101.$route.params.uid,
            data: {
              name: vm101.RegisterForm.getFieldValue("NodeIDName"),
              NodeIDPath: vm101.RegisterForm.getFieldValue("NodeIDPath"),
              auth: vm101.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm101.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: vm101.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: vm101.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm101.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm101.RegisterForm.getFieldValue("dataRecord")),
              Description: vm101.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record104.data.alarm == 1 && (record104.data.alarmLevel = parseInt(vm101.RegisterForm.getFieldValue("AlarmLevel")), record104.data.AlarmMessage = vm101.RegisterForm.getFieldValue("AlarmMessage"), record104.data.AlarmClearMessage = vm101.RegisterForm.getFieldValue("AlarmClearMessage"));
          record104.data.record == 1 && (record104.data.recordInterval = parseInt(vm101.RegisterForm.getFieldValue("dataRecordTime")), record104.data.RecordType = parseInt(vm101.RegisterForm.getFieldValue("dataRecordType")), record104.data.recordInterval = parseInt(vm101.RegisterForm.getFieldValue("dataRecordTime")), record104.data.RecordDataCharge = vm101.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm101.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var local105 = vm101;
          module_8.d(record104).then(function (param109) {
            if (param109.data.code == 2002) {
              var local110 = module_4.a(local105.registerGroupDataSource),
                local111 = local110.filter(function (param115) {
                  return local105.editingKey === param115.uuid;
                })[0];
              local111 && (local111.name = local105.RegisterForm.getFieldValue("NodeIDName"), local111.NodeIDPath = local105.RegisterForm.getFieldValue("NodeIDPath"), local111.auth = local105.RegisterForm.getFieldValue("NodeIDAccessLevel"), local111.type = local105.RegisterForm.getFieldValue("NodeIDDataType"), local111.unit = local105.RegisterForm.getFieldValue("dataUnit"), local111.conversionExpression = local105.RegisterForm.getFieldValue("ConversionExpression"), local111.alarm = parseInt(local105.RegisterForm.getFieldValue("dataAlarm")), local111.alarmLevel = parseInt(local105.RegisterForm.getFieldValue("AlarmLevel")), local111.AlarmMessage = local105.RegisterForm.getFieldValue("AlarmMessage"), local111.AlarmClearMessage = local105.RegisterForm.getFieldValue("AlarmClearMessage"), local111.record = parseInt(local105.RegisterForm.getFieldValue("dataRecord")), local111.RecordType = parseInt(local105.RegisterForm.getFieldValue("dataRecordType")), local111.recordInterval = parseInt(local105.RegisterForm.getFieldValue("dataRecordTime")), local111.RecordDataCharge = local105.RegisterForm.getFieldValue("dataRecordChargeValue") ? local105.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local105.registerGroupDataSource = local110);
              local105.$message.success(local105.$t("dataModel.saveSuccess"));
              local105.RegisterVisible = false;
            } else param109.data.code == 2001 ? local105.$message.error(local105.$t("dataModel.RESTFulData.RegisterExist")) : local105.$message.error(local105.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    RESTFulDataList: function () {
      this.messageShowLoad = true;
      var record117 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm118 = this;
      vm118.registerGroupDataSource = [];
      module_8.e(record117).then(function (param121) {
        vm118.messageShowLoad = false;
        param121.data.code == 0 && (vm118.registerGroupDataSource = param121.data.list);
      }).catch(function () {
        vm118.messageShowLoad = false;
        vm118.$message.error(vm118.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm123 = this;
      this.RegisterForm.validateFields(function (param125) {
        if (!param125) {
          vm123.messageShowLoad = true;
          var record126 = {
            muid: vm123.$route.params.uid,
            modeltype: 3,
            name: vm123.RegisterForm.getFieldValue("NodeIDName"),
            NodeIDPath: vm123.RegisterForm.getFieldValue("NodeIDPath"),
            auth: vm123.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm123.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm123.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm123.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm123.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm123.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm123.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm123.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm123.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm123.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm123.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm123.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm123.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm123.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm123.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm123.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm123.RegisterVisible = false;
          var local127 = vm123;
          module_8.b(record126).then(function (param131) {
            local127.messageShowLoad = false;
            param131.data.code == 2002 ? (local127.RESTFulDataList(), local127.$message.success(local127.$t("dataModel.saveSuccess"))) : param131.data.code == 2001 ? local127.$message.error(local127.$t("dataModel.RESTFulData.RegisterExist")) : local127.$message.error(local127.$t("dataModel.saveFailed"));
          }).catch(function () {
            local127.messageShowLoad = false;
            local127.$message.error(local127.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param133, param134) {
      var vm135 = this,
        record136 = {
          uuid: param133,
          muid: param134
        };
      module_8.c(record136).then(function (param141) {
        param141.data.code == 200 ? (vm135.$message.success(vm135.$t("dataModel.deleteSuccess")), vm135.RESTFulDataList()) : vm135.$message.error(vm135.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/VirtualDevice");
    },
    alarmCharge: function (param143) {
      this.alarmStatus = parseInt(param143);
      var vm144 = this;
      this.$nextTick(function () {
        vm144.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param147) {
      this.recordStatus = parseInt(param147);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-5b3be599.css"></style>
