<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event267) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.opcuaModel.AddNodeID") }}</a-button>
        <a-upload name="file" :multiple="false" :action="importUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="nodeidImport">
          <a-button type="primary">
            <a-icon type="upload">
            </a-icon>
            {{ " "+$t("dataModel.opcuaModel.ImportNodeID") }}</a-button>
          </a-upload>
          <a-button type="default" @click="(event269) => (onBlackCLK())">
            <a-icon type="backward">
            </a-icon>
            {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
            <a-button type="link">
              <a href="https://www.ismctl.com/soft/OPCUAExplorer.zip">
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
                    <template v-for="(event311, event312) in registerGroupColumns">
                      <template>
                        <span :key="event312">
                          {{ $t(event311.slotName) }}</span>
                        </template>
                      </template>
                      <template #filterDropdown="slotProps">
                        <div style="padding: 8px">
                          <a-input :placeholder="&quot;Search &quot;.concat(value276.dataIndex)" :value="value273[0]" v-ant-ref="function(event283){return searchInput=event283;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event285) => (value272(event285.target.value?[event285.target.value]:[]))" @pressEnter="() => (handleSearch(value273,value274,dataIndex))">
                          </a-input>
                          <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value273,value274,dataIndex))">
                            {{ " "+$t("readData.Search")+" " }}</a-button>
                            <a-button size="small" style="width: 90px" @click="() => (handleReset(value275))">
                              {{ " "+$t("readData.Reset")+" " }}</a-button>
                            </div>
                          </template>
                          <template #filterIcon="slotProps">
                            <a-icon :style="{color:slotProps?&quot;#108ee9&quot;:void 0}" type="search">
                            </a-icon>
                          </template>
                          <template #name="slotProps">
                            <template v-if="searchText&&searchedColumn===slotMeta.dataIndex">
                              <span>
                                <template v-for="(event297, event298) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                                  <template v-if="event297.toLowerCase()===searchText.toLowerCase()">
                                    <mark :key="event298" class="highlight">
                                      {{ $t(event297) }}</mark>
                                    </template>
                                    <template v-else>
                                      {{ $t(event297) }}</template>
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
                                                                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event309) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                                                      <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDPath&quot;)">
                                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;NodeIDPath&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDPath&quot;),whitespace:true}]}]">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </a-row>
                                                                  <a-row gutter="16">
                                                                    <a-col span="12">
                                                                      <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;)">
                                                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;),whitespace:true}]}]" class="DataType">
                                                                          <a-select-option value="1">
                                                                            Boolean</a-select-option>
                                                                            <a-select-option value="2">
                                                                              SByte</a-select-option>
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
                                                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAlarm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataAlarm&quot;)}]}]" @change="alarmCharge">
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
                                                                                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecord&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecord&quot;)}]}]" @change="recordCharge">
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
                                                                                                                                <a-button key="back" @click="(event315) => { RegisterVisible=false; }">
                                                                                                                                  {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                                                </div>
                                                                                                                              </a-drawer>
                                                                                                                            </div>
</template>

<script>import * as module_120 from "@/utils/modules/2909.js";
import * as module_121 from "@/utils/runtime/c7eb.js";
import * as module_122 from "@/utils/modules/53ca.js";
import * as module_123 from "@/utils/runtime/1da1.js";
import * as module_124 from "@/api/services/8448.js";
import * as module_125 from "@/constants/routes.js";
import * as module_126 from "@/utils/modules/e39e.js";
import * as module_129 from "@/utils/modules/2877.js";
import * as __inline_8448 from "@/api/services/8448.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_bb1f from "@/constants/modules/bb1f.js";
var list127 = [];
export default {
  name: "OpcuaModelNodeID",
  data: function () {
    var vm145 = this;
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
          callback: function (param147) {
            switch (param147) {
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
          callback: function (param149) {
            switch (param149) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param151) {
            switch (param151) {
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
          callback: function (param153) {
            switch (param153) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param155) {
            switch (param155) {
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
      exportName: "opcua数据模板",
      localUpgradeUrl: module_125.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      DataRecordType: 0,
      importUrl: module_125.ImportNodeID + "/" + this.$route.params.uid,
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
        onFilter: function (param157, param158) {
          return param158.name.toString().toLowerCase().includes(param157.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param161) {
          param161 && setTimeout(function () {
            vm145.searchInput.focus();
          }, 0);
        }
      }, {
        slotName: this.$t("dataModel.opcuaModel.NodeIDPath"),
        scopedSlots: {
          customRender: "NodeIDPath",
          title: this.$t("dataModel.opcuaModel.NodeIDPath")
        },
        width: "15%",
        align: "left",
        dataIndex: "NodeIDPath"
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
      dataSource: list127,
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
      var vm163 = this;
      return module_123.a(module_121.a().mark(function fn165() {
        var local166;
        return module_121.a().wrap(function (param169) {
          for (;;) switch (param169.prev = param169.next) {
            case 0:
              return local166 = vm163.registerGroupDataSource.map(function (param171) {
                var record172 = {};
                for (var local173 in vm163.json_fields_cn) {
                  var local174 = vm163.json_fields_cn[local173];
                  if ("string" == typeof local174) record172[local173] = param171[local174];else {
                    if ("object" === module_122.a(local174) && local174.field) {
                      var local175 = param171[local174.field];
                      local174.callback ? record172[local173] = local174.callback(local175) : record172[local173] = local175;
                    }
                  }
                }
                return record172;
              }), param169.next = 3, module_126.b(local166, vm163.json_fields_cn, vm163.exportName, "", false);
            case 3:
            case "end":
              return param169.stop();
          }
        }, fn165);
      }))();
    },
    isSpec: function (param181) {
      return /[~!@#$%^&*<>|'-]/gi.test(param181);
    },
    isValidateTxtNonSpec: function (param183, param184, param185) {
      if (null != param184 && "" !== param184) {
        var local186 = param184.charAt(0);
        this.isSpec(param184) || -1 !== param184.indexOf(" ") || !isNaN(parseFloat(local186)) && isFinite(local186) ? param185(new Error(this.$t("status.noSpecialCharOrSpace"))) : param185();
      } else param185();
    },
    localUpgradeCharge: function (param191) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param191.file.status) {
        this.$message.destroy();
        var local192 = param191.file.response;
        local192.Code == 0 ? (this.$message.success("".concat(param191.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local192.Code ? this.$message.error("".concat(param191.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param191.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param191.file.status;
      this.messageShowLoad = false;
    },
    handleSearch: function (param195, param196, param197) {
      param196();
      this.searchText = param195[0];
      this.searchedColumn = param197;
    },
    handleReset: function (param201) {
      param201();
      this.searchText = "";
    },
    chargeDataRecordType: function (param203) {
      this.DataRecordType = parseInt(param203);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    nodeidImport: function (param205) {
      this.dataSource = [];
      var vm206 = this;
      if (this.messageShowLoad = true, "done" === param205.file.status) {
        var local207 = param205.file.response;
        vm206.$message.destroy();
        local207.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
          vm206.$message.destroy();
        }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
          vm206.$message.destroy();
        }, 1000));
      }
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param211) {
      var vm212 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param211.uuid;
      this.alarmStatus = param211.alarm;
      this.recordStatus = param211.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param211.RecordType;
      param211.recordInterval == 0 && (param211.recordInterval = 1);
      setTimeout(function () {
        vm212.RegisterForm.setFieldsValue({
          NodeIDName: param211.name,
          NodeIDPath: param211.NodeIDPath,
          NodeIDDataType: param211.type,
          NodeIDAccessLevel: param211.auth,
          dataUnit: param211.unit,
          NodeIDDec: param211.Description,
          ConversionExpression: param211.conversionExpression
        });
        param211.alarm == 1 ? vm212.RegisterForm.setFieldsValue({
          dataAlarm: param211.alarm.toString(),
          AlarmLevel: param211.alarmLevel.toString(),
          dataRecord: param211.record.toString(),
          AlarmMessage: param211.AlarmMessage,
          AlarmClearMessage: param211.AlarmClearMessage
        }) : param211.record == 1 ? vm212.RegisterForm.setFieldsValue({
          dataAlarm: param211.alarm.toString(),
          dataRecord: param211.record.toString(),
          dataRecordType: param211.RecordType.toString(),
          dataRecordChargeValue: param211.RecordDataCharge.toString(),
          dataRecordTime: param211.recordInterval.toString()
        }) : vm212.RegisterForm.setFieldsValue({
          dataRecord: param211.record.toString(),
          dataAlarm: param211.alarm.toString()
        });
        vm212.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm215 = this;
      this.RegisterForm.validateFields(function (param217) {
        if (!param217) {
          var record218 = {
            uuid: vm215.editingKey,
            muid: vm215.$route.params.uid,
            data: {
              name: vm215.RegisterForm.getFieldValue("NodeIDName"),
              NodeIDPath: vm215.RegisterForm.getFieldValue("NodeIDPath"),
              auth: vm215.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm215.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: vm215.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: vm215.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm215.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm215.RegisterForm.getFieldValue("dataRecord")),
              Description: vm215.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record218.data.alarm == 1 && (record218.data.alarmLevel = parseInt(vm215.RegisterForm.getFieldValue("AlarmLevel")), record218.data.AlarmMessage = vm215.RegisterForm.getFieldValue("AlarmMessage"), record218.data.AlarmClearMessage = vm215.RegisterForm.getFieldValue("AlarmClearMessage"));
          record218.data.record == 1 && (record218.data.recordInterval = parseInt(vm215.RegisterForm.getFieldValue("dataRecordTime")), record218.data.RecordType = parseInt(vm215.RegisterForm.getFieldValue("dataRecordType")), record218.data.recordInterval = parseInt(vm215.RegisterForm.getFieldValue("dataRecordTime")), record218.data.RecordDataCharge = vm215.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm215.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var local219 = vm215;
          module_124.f(record218).then(function (param223) {
            if (param223.data.code == 2002) {
              var local224 = module_120.a(local219.registerGroupDataSource),
                local225 = local224.filter(function (param229) {
                  return local219.editingKey === param229.uuid;
                })[0];
              local225 && (local225.name = local219.RegisterForm.getFieldValue("NodeIDName"), local225.NodeIDPath = local219.RegisterForm.getFieldValue("NodeIDPath"), local225.auth = local219.RegisterForm.getFieldValue("NodeIDAccessLevel"), local225.type = local219.RegisterForm.getFieldValue("NodeIDDataType"), local225.unit = local219.RegisterForm.getFieldValue("dataUnit"), local225.Description = local219.RegisterForm.getFieldValue("NodeIDDec"), local225.conversionExpression = local219.RegisterForm.getFieldValue("ConversionExpression"), local225.alarm = parseInt(local219.RegisterForm.getFieldValue("dataAlarm")), local225.alarmLevel = parseInt(local219.RegisterForm.getFieldValue("AlarmLevel")), local225.AlarmMessage = local219.RegisterForm.getFieldValue("AlarmMessage"), local225.AlarmClearMessage = local219.RegisterForm.getFieldValue("AlarmClearMessage"), local225.record = parseInt(local219.RegisterForm.getFieldValue("dataRecord")), local225.RecordType = parseInt(local219.RegisterForm.getFieldValue("dataRecordType")), local225.recordInterval = parseInt(local219.RegisterForm.getFieldValue("dataRecordTime")), local225.RecordDataCharge = local219.RegisterForm.getFieldValue("dataRecordChargeValue") ? local219.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local219.registerGroupDataSource = local224);
              local219.$message.success(local219.$t("dataModel.saveSuccess"));
              local219.RegisterVisible = false;
            } else local219.$message.error(local219.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record231 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm232 = this;
      vm232.registerGroupDataSource = [];
      module_124.g(record231).then(function (param235) {
        vm232.messageShowLoad = false;
        param235.data.code == 0 && (vm232.registerGroupDataSource = param235.data.list);
      }).catch(function () {
        vm232.messageShowLoad = false;
        vm232.$message.error(vm232.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm237 = this;
      this.RegisterForm.validateFields(function (param239) {
        if (!param239) {
          vm237.messageShowLoad = true;
          var record240 = {
            muid: vm237.$route.params.uid,
            modeltype: 3,
            name: vm237.RegisterForm.getFieldValue("NodeIDName"),
            NodeIDPath: vm237.RegisterForm.getFieldValue("NodeIDPath"),
            auth: vm237.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm237.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm237.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm237.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm237.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm237.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm237.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm237.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm237.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm237.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm237.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm237.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm237.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm237.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm237.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm237.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm237.RegisterVisible = false;
          var local241 = vm237;
          module_124.d(record240).then(function (param245) {
            local241.messageShowLoad = false;
            param245.data.code == 2002 ? (local241.NodeIdList(), local241.$message.success(local241.$t("dataModel.saveSuccess"))) : param245.data.code == 2001 ? local241.$message.error(local241.$t("dataModel.modbusModel.RegisterExist")) : local241.$message.error(local241.$t("dataModel.saveFailed"));
          }).catch(function () {
            local241.messageShowLoad = false;
            local241.$message.error(local241.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param247, param248) {
      var vm249 = this,
        record250 = {
          uuid: param247,
          muid: param248
        };
      module_124.e(record250).then(function (param255) {
        param255.data.code == 200 ? (vm249.$message.success(vm249.$t("dataModel.deleteSuccess")), vm249.NodeIdList()) : vm249.$message.error(vm249.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/OPCUAModel");
    },
    alarmCharge: function (param257) {
      this.alarmStatus = parseInt(param257);
      var vm258 = this;
      this.$nextTick(function () {
        vm258.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param261) {
      this.recordStatus = parseInt(param261);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-90d7de00.css"></style>
