<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(clickEvent) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.opcuaModel.AddNodeID") }}</a-button>
        <a-upload name="file" :multiple="false" :action="importUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="nodeidImport">
          <a-button type="primary">
            <a-icon type="upload">
            </a-icon>
            {{ " "+$t("dataModel.opcuaModel.ImportNodeID") }}</a-button>
          </a-upload>
          <a-button type="default" @click="(clickEvent2) => (onBlackCLK())">
            <a-icon type="backward">
            </a-icon>
            {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
            <a-button type="link">
              <a href="https://www.ismctl.com/soft/IEDExplorer_0.80a.zip">
                {{ $t("dataModel.opcuaModel.ImportTool") }}</a>
              </a-button>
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
                </a-space>
                <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                  <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                    <template v-for="(vforEvent, vforEvent2) in registerGroupColumns">
                      <template>
                        <span :key="vforEvent2">
                          {{ $t(vforEvent.slotName) }}</span>
                        </template>
                      </template>
                      <template #filterDropdown="slotScope">
                        <div style="padding: 8px">
                          <a-input :placeholder="'Search '.concat(slotScope.column.dataIndex)" :value="(slotScope.selectedKeys || [])[0]" v-ant-ref="function(vantrefEvent){return searchInput=vantrefEvent;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(changeEvent) => (slotScope.setSelectedKeys([changeEvent.target.value]))" @pressEnter="() => (handleSearch(slotScope.selectedKeys, slotScope.confirm, slotScope.column.dataIndex))">
                          </a-input>
                          <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(slotScope.selectedKeys, slotScope.confirm, slotScope.column.dataIndex))">
                            {{ " "+$t("readData.Search")+" " }}</a-button>
                            <a-button size="small" style="width: 90px" @click="() => (handleReset(slotScope.clearFilters))">
                              {{ " "+$t("readData.Reset")+" " }}</a-button>
                            </div>
                          </template>
                          <template #filterIcon="slotScope">
                            <a-icon :style="{color:slotScope?'#108ee9':void 0}" type="search">
                            </a-icon>
                          </template>
                          <template #name="slotScope">
                            <template v-if="searchText&&searchedColumn==='name'">
                              <span>
                                <template v-for="(vforEvent3, vforEvent4) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                                  <template v-if="vforEvent3.toLowerCase()===searchText.toLowerCase()">
                                    <mark :key="vforEvent4" class="highlight">
                                      {{ $t(vforEvent3) }}</mark>
                                    </template>
                                    <template v-else>
                                      {{ $t(vforEvent3) }}</template>
                                    </template>
                                  </span>
                                </template>
                                <template v-else>
                                  {{ " "+$t(slotScope)+" " }}</template>
                                </template>
                                <template #NodeIDDataType="slotScope">
                                  <template v-if="1==slotScope.text">
                                    <span>
                                      Boolean</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="4==slotScope.text">
                                        <span>
                                          VisibleString</span>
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
                                                      <template v-if="10==slotScope.text">
                                                        <span>
                                                          Float</span>
                                                        </template>
                                                        <template v-else>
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
                                                        <a-col span="12">
                                                          <a-form-item :label="$t('dataModel.opcuaModel.NodeIDPath')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['NodeIDPath',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDPath'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                      </a-row>
                                                      <a-row gutter="16">
                                                        <a-col span="12">
                                                          <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                            <a-select autocomplete="autocomplete" v-decorator="['NodeIDDataType',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]}]" class="DataType">
                                                              <a-select-option value="1">
                                                                Boolean</a-select-option>
                                                                <a-select-option value="4">
                                                                  VisibleString</a-select-option>
                                                                  <a-select-option value="6">
                                                                    Int32</a-select-option>
                                                                    <a-select-option value="7">
                                                                      UInt32</a-select-option>
                                                                      <a-select-option value="8">
                                                                        Int64</a-select-option>
                                                                        <a-select-option value="10">
                                                                          Float</a-select-option>
                                                                        </a-select>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                    <a-col span="12">
                                                                      <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDataFunType')">
                                                                        <a-select autocomplete="autocomplete" v-decorator="['NodeIDDataFunType',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataFunType'),whitespace:true}]}]" class="DataType">
                                                                          <a-select-option value="1">
                                                                            ST</a-select-option>
                                                                            <a-select-option value="2">
                                                                              MX</a-select-option>
                                                                              <a-select-option value="3">
                                                                                SP</a-select-option>
                                                                                <a-select-option value="4">
                                                                                  SV</a-select-option>
                                                                                  <a-select-option value="5">
                                                                                    CF</a-select-option>
                                                                                    <a-select-option value="6">
                                                                                      DC</a-select-option>
                                                                                      <a-select-option value="7">
                                                                                        SG</a-select-option>
                                                                                        <a-select-option value="8">
                                                                                          SE</a-select-option>
                                                                                          <a-select-option value="9">
                                                                                            SR</a-select-option>
                                                                                            <a-select-option value="10">
                                                                                              OR</a-select-option>
                                                                                              <a-select-option value="11">
                                                                                                BL</a-select-option>
                                                                                                <a-select-option value="12">
                                                                                                  EX</a-select-option>
                                                                                                  <a-select-option value="13">
                                                                                                    CO</a-select-option>
                                                                                                    <a-select-option value="14">
                                                                                                      US</a-select-option>
                                                                                                      <a-select-option value="15">
                                                                                                        MS</a-select-option>
                                                                                                        <a-select-option value="16">
                                                                                                          RP</a-select-option>
                                                                                                          <a-select-option value="17">
                                                                                                            BR</a-select-option>
                                                                                                            <a-select-option value="18">
                                                                                                              LG</a-select-option>
                                                                                                              <a-select-option value="19">
                                                                                                                GO</a-select-option>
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
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as iec61850Api from "@/api/services/iec61850Api.js";
import * as routes from "@/constants/routes.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var itemList = [];
export default {
  name: "IEC61850ModelNodeID",
  data: function () {
    var componentInstance = this;
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      json_fields_cn: {
        "数据名称": "name",
        "节点地址": "NodeIDPath",
        "权限(ReadOnly,ReadWrite)": "auth",
        "类型": {
          field: "type",
          callback: function (value) {
            switch (value) {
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
          callback: function (itemValue) {
            switch (itemValue) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (currentValue) {
            switch (currentValue) {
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
          callback: function (fieldValue) {
            switch (fieldValue) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (entryValue) {
            switch (entryValue) {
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
      exportName: "IEC61850数据模板",
      localUpgradeUrl: routes.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      DataRecordType: 0,
      importUrl: routes.IEC61850ImportNodeID + "/" + this.$route.params.uid,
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
          filterDropdown: "filterDropdown",
          filterIcon: "filterIcon",
          customRender: "name",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "15%",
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
        slotName: this.$t("dataModel.opcuaModel.NodeIDPath"),
        scopedSlots: {
          customRender: "NodeIDPath",
          title: this.$t("dataModel.opcuaModel.NodeIDPath")
        },
        width: "25%",
        align: "left",
        dataIndex: "NodeIDPath"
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
        width: "10%",
        align: "center",
        dataIndex: "auth"
      }, {
        title: this.$t("dataModel.modelTableOpt"),
        width: "10%",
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
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return localValue = componentInstance2.registerGroupDataSource.map(function (item) {
                var resultRecord = {};
                for (var localValue2 in componentInstance2.json_fields_cn) {
                  var localValue2Value = componentInstance2.json_fields_cn[localValue2];
                  if ("string" == typeof localValue2Value) resultRecord[localValue2] = item[localValue2Value];else {
                    if ("object" === typeofValue(localValue2Value) && localValue2Value.field) {
                      var memberValue = item[localValue2Value.field];
                      localValue2Value.callback ? resultRecord[localValue2] = localValue2Value.callback(memberValue) : resultRecord[localValue2] = memberValue;
                    }
                  }
                }
                return resultRecord;
              }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstance2.json_fields_cn, componentInstance2.exportName, "", false);
            case 3:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue);
      }))();
    },
    isSpec: function (optionValue) {
      return /[~!@#$%^&*<>|'-]/gi.test(optionValue);
    },
    isValidateTxtNonSpec: function (inputValue, charAtValue, resultValue) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValue2 = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? resultValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : resultValue();
      } else resultValue();
    },
    localUpgradeCharge: function (fileValue) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    handleSearch: function (selectedValue, cellValue, rowValue) {
      cellValue();
      this.searchText = selectedValue[0];
      this.searchedColumn = rowValue;
    },
    handleReset: function (payloadValue) {
      payloadValue();
      this.searchText = "";
    },
    chargeDataRecordType: function (valueA) {
      this.DataRecordType = parseInt(valueA);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    nodeidImport: function (fileValue2) {
      this.dataSource = [];
      var componentInstance3 = this;
      if (this.messageShowLoad = true, "done" === fileValue2.file.status) {
        var responseValue2 = fileValue2.file.response;
        componentInstance3.$message.destroy();
        responseValue2.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
          componentInstance3.$message.destroy();
        }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
          componentInstance3.$message.destroy();
        }, 1000));
      }
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (recordItem) {
      var componentInstance4 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordItem.uuid;
      this.alarmStatus = recordItem.alarm;
      this.recordStatus = recordItem.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordItem.RecordType;
      recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
      setTimeout(function () {
        componentInstance4.RegisterForm.setFieldsValue({
          NodeIDName: recordItem.name,
          NodeIDPath: recordItem.NodeIDPath,
          NodeIDDataType: recordItem.type,
          NodeIDDataFunType: recordItem.FunType,
          NodeIDAccessLevel: recordItem.auth,
          dataUnit: recordItem.unit,
          NodeIDDec: recordItem.Description,
          ConversionExpression: recordItem.conversionExpression
        });
        recordItem.alarm == 1 ? componentInstance4.RegisterForm.setFieldsValue({
          dataAlarm: recordItem.alarm.toString(),
          AlarmLevel: recordItem.alarmLevel.toString(),
          dataRecord: recordItem.record.toString(),
          AlarmMessage: recordItem.AlarmMessage,
          AlarmClearMessage: recordItem.AlarmClearMessage
        }) : recordItem.record == 1 ? componentInstance4.RegisterForm.setFieldsValue({
          dataAlarm: recordItem.alarm.toString(),
          dataRecord: recordItem.record.toString(),
          dataRecordType: recordItem.RecordType.toString(),
          dataRecordChargeValue: recordItem.RecordDataCharge.toString(),
          dataRecordTime: recordItem.recordInterval.toString()
        }) : componentInstance4.RegisterForm.setFieldsValue({
          dataRecord: recordItem.record.toString(),
          dataAlarm: recordItem.alarm.toString()
        });
        componentInstance4.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var componentInstance5 = this;
      this.RegisterForm.validateFields(function (valueB) {
        if (!valueB) {
          var uuidRecord = {
            uuid: componentInstance5.editingKey,
            muid: componentInstance5.$route.params.uid,
            data: {
              name: componentInstance5.RegisterForm.getFieldValue("NodeIDName"),
              NodeIDPath: componentInstance5.RegisterForm.getFieldValue("NodeIDPath"),
              auth: componentInstance5.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: componentInstance5.RegisterForm.getFieldValue("NodeIDDataType"),
              FunType: componentInstance5.RegisterForm.getFieldValue("NodeIDDataFunType"),
              unit: componentInstance5.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: componentInstance5.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(componentInstance5.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(componentInstance5.RegisterForm.getFieldValue("dataRecord")),
              Description: componentInstance5.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(componentInstance5.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = componentInstance5.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = componentInstance5.RegisterForm.getFieldValue("AlarmClearMessage"));
          uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstance5.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstance5.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstance5.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstance5.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstance5.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var localValue3 = componentInstance5;
          iec61850Api.iec61850ModelNodeIDEdit(uuidRecord).then(function (response2) {
            if (response2.data.code == 2002) {
              var computedValue = toConsumableArray(localValue3.registerGroupDataSource),
                memberValue2 = computedValue.filter(function (item2) {
                  return localValue3.editingKey === item2.uuid;
                })[0];
              memberValue2 && (memberValue2.name = localValue3.RegisterForm.getFieldValue("NodeIDName"), memberValue2.NodeIDPath = localValue3.RegisterForm.getFieldValue("NodeIDPath"), memberValue2.auth = localValue3.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValue2.type = localValue3.RegisterForm.getFieldValue("NodeIDDataType"), memberValue2.FunType = localValue3.RegisterForm.getFieldValue("NodeIDDataFunType"), memberValue2.unit = localValue3.RegisterForm.getFieldValue("dataUnit"), memberValue2.Description = localValue3.RegisterForm.getFieldValue("NodeIDDec"), memberValue2.conversionExpression = localValue3.RegisterForm.getFieldValue("ConversionExpression"), memberValue2.alarm = parseInt(localValue3.RegisterForm.getFieldValue("dataAlarm")), memberValue2.alarmLevel = parseInt(localValue3.RegisterForm.getFieldValue("AlarmLevel")), memberValue2.AlarmMessage = localValue3.RegisterForm.getFieldValue("AlarmMessage"), memberValue2.AlarmClearMessage = localValue3.RegisterForm.getFieldValue("AlarmClearMessage"), memberValue2.record = parseInt(localValue3.RegisterForm.getFieldValue("dataRecord")), memberValue2.RecordType = parseInt(localValue3.RegisterForm.getFieldValue("dataRecordType")), memberValue2.recordInterval = parseInt(localValue3.RegisterForm.getFieldValue("dataRecordTime")), memberValue2.RecordDataCharge = localValue3.RegisterForm.getFieldValue("dataRecordChargeValue") ? localValue3.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue3.registerGroupDataSource = computedValue);
              localValue3.$message.success(localValue3.$t("dataModel.saveSuccess"));
              localValue3.RegisterVisible = false;
            } else localValue3.$message.error(localValue3.$t("dataModel.saveFailed"));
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
      var componentInstance6 = this;
      componentInstance6.registerGroupDataSource = [];
      iec61850Api.iec61850ModelNodeIDList(muidRecord).then(function (response3) {
        componentInstance6.messageShowLoad = false;
        response3.data.code == 0 && (componentInstance6.registerGroupDataSource = response3.data.list);
      }).catch(function () {
        componentInstance6.messageShowLoad = false;
        componentInstance6.$message.error(componentInstance6.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var componentInstance7 = this;
      this.RegisterForm.validateFields(function (valueC) {
        if (!valueC) {
          componentInstance7.messageShowLoad = true;
          var muidRecord2 = {
            muid: componentInstance7.$route.params.uid,
            modeltype: 350,
            name: componentInstance7.RegisterForm.getFieldValue("NodeIDName"),
            NodeIDPath: componentInstance7.RegisterForm.getFieldValue("NodeIDPath"),
            auth: componentInstance7.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: componentInstance7.RegisterForm.getFieldValue("NodeIDDataType"),
            FunType: componentInstance7.RegisterForm.getFieldValue("NodeIDDataFunType"),
            unit: componentInstance7.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstance7.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstance7.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstance7.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstance7.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstance7.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstance7.RegisterForm.getFieldValue("dataRecord")),
            RecordType: componentInstance7.RegisterForm.getFieldValue("dataRecordType") ? parseInt(componentInstance7.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: componentInstance7.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(componentInstance7.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: componentInstance7.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstance7.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: componentInstance7.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstance7.RegisterVisible = false;
          var localValue4 = componentInstance7;
          iec61850Api.iec61850ModelNodeIDAdd(muidRecord2).then(function (response4) {
            localValue4.messageShowLoad = false;
            response4.data.code == 2002 ? (localValue4.NodeIdList(), localValue4.$message.success(localValue4.$t("dataModel.saveSuccess"))) : response4.data.code == 2001 ? localValue4.$message.error(localValue4.$t("dataModel.modbusModel.RegisterExist")) : localValue4.$message.error(localValue4.$t("dataModel.saveFailed"));
          }).catch(function () {
            localValue4.messageShowLoad = false;
            localValue4.$message.error(localValue4.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (valueD, valueE) {
      var componentInstance8 = this,
        uuidRecord2 = {
          uuid: valueD,
          muid: valueE
        };
      iec61850Api.iec61850ModelNodeIDDel(uuidRecord2).then(function (response5) {
        response5.data.code == 200 ? (componentInstance8.$message.success(componentInstance8.$t("dataModel.deleteSuccess")), componentInstance8.NodeIdList()) : componentInstance8.$message.error(componentInstance8.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/IEC61850Model");
    },
    alarmCharge: function (valueF) {
      this.alarmStatus = parseInt(valueF);
      var componentInstance9 = this;
      this.$nextTick(function () {
        componentInstance9.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (valueG) {
      this.recordStatus = parseInt(valueG);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-2a594189.css */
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
