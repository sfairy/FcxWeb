<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event151) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.opcuaModel.AddNodeID") }}</a-button>
        <a-upload name="file" :multiple="false" :action="importUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="nodeidImport">
          <a-button type="primary">
            <a-icon type="upload">
            </a-icon>
            {{ " "+$t("dataModel.opcuaModel.ImportNodeID") }}</a-button>
          </a-upload>
          <a-button type="default" @click="(event153) => (onBlackCLK())">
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
                    <template v-for="(event195, event196) in registerGroupColumns">
                      <template>
                        <span :key="event196">
                          {{ $t(event195.slotName) }}</span>
                        </template>
                      </template>
                      <template #filterDropdown="slotProps">
                        <div style="padding: 8px">
                          <a-input :placeholder="&quot;Search &quot;.concat(value160.dataIndex)" :value="value157[0]" v-ant-ref="function(event167){return searchInput=event167;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event169) => (value156(event169.target.value?[event169.target.value]:[]))" @pressEnter="() => (handleSearch(value157,value158,dataIndex))">
                          </a-input>
                          <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value157,value158,dataIndex))">
                            {{ " "+$t("readData.Search")+" " }}</a-button>
                            <a-button size="small" style="width: 90px" @click="() => (handleReset(value159))">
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
                                <template v-for="(event181, event182) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                                  <template v-if="event181.toLowerCase()===searchText.toLowerCase()">
                                    <mark :key="event182" class="highlight">
                                      {{ $t(event181) }}</mark>
                                    </template>
                                    <template v-else>
                                      {{ $t(event181) }}</template>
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
                                      <template v-if="4==slotProps">
                                        <span>
                                          VisibleString</span>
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
                                                      <template v-if="10==slotProps">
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
                                                        <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event193) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                                                      <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataFunType&quot;)">
                                                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataFunType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataFunType&quot;),whitespace:true}]}]" class="DataType">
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
                                                                                                                                              <a-button key="back" @click="(event199) => { RegisterVisible=false; }">
                                                                                                                                                {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                                                              </div>
                                                                                                                                            </a-drawer>
                                                                                                                                          </div>
</template>

<script>import * as module_4 from "@/utils/modules/2909.js";
import * as module_5 from "@/utils/runtime/c7eb.js";
import * as module_6 from "@/utils/modules/53ca.js";
import * as module_7 from "@/utils/runtime/1da1.js";
import * as module_8 from "@/api/services/95ad.js";
import * as module_9 from "@/constants/routes.js";
import * as module_10 from "@/utils/modules/e39e.js";
import * as module_13 from "@/utils/modules/2877.js";
import * as __inline_95ad from "@/api/services/95ad.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_c4be from "@/constants/modules/c4be.js";
var list11 = [];
export default {
  name: "IEC61850ModelNodeID",
  data: function () {
    var vm29 = this;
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
          callback: function (param31) {
            switch (param31) {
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
          callback: function (param33) {
            switch (param33) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param35) {
            switch (param35) {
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
          callback: function (param37) {
            switch (param37) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param39) {
            switch (param39) {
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
      localUpgradeUrl: module_9.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      DataRecordType: 0,
      importUrl: module_9.IEC61850ImportNodeID + "/" + this.$route.params.uid,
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
        onFilter: function (param41, param42) {
          return param42.name.toString().toLowerCase().includes(param41.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param45) {
          param45 && setTimeout(function () {
            vm29.searchInput.focus();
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
      dataSource: list11,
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
                      local58.callback ? record56[local57] = local58.callback(local59) : record56[local57] = local59;
                    }
                  }
                }
                return record56;
              }), param53.next = 3, module_10.b(local50, vm47.json_fields_cn, vm47.exportName, "", false);
            case 3:
            case "end":
              return param53.stop();
          }
        }, fn49);
      }))();
    },
    isSpec: function (param65) {
      return /[~!@#$%^&*<>|'-]/gi.test(param65);
    },
    isValidateTxtNonSpec: function (param67, param68, param69) {
      if (null != param68 && "" !== param68) {
        var local70 = param68.charAt(0);
        this.isSpec(param68) || -1 !== param68.indexOf(" ") || !isNaN(parseFloat(local70)) && isFinite(local70) ? param69(new Error(this.$t("status.noSpecialCharOrSpace"))) : param69();
      } else param69();
    },
    localUpgradeCharge: function (param75) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param75.file.status) {
        var local76 = param75.file.response;
        this.$message.destroy();
        local76.Code == 0 ? (this.$message.success("".concat(param75.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local76.Code ? this.$message.error("".concat(param75.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param75.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param75.file.status;
      this.messageShowLoad = false;
    },
    handleSearch: function (param79, param80, param81) {
      param80();
      this.searchText = param79[0];
      this.searchedColumn = param81;
    },
    handleReset: function (param85) {
      param85();
      this.searchText = "";
    },
    chargeDataRecordType: function (param87) {
      this.DataRecordType = parseInt(param87);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    nodeidImport: function (param89) {
      this.dataSource = [];
      var vm90 = this;
      if (this.messageShowLoad = true, "done" === param89.file.status) {
        var local91 = param89.file.response;
        vm90.$message.destroy();
        local91.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
          vm90.$message.destroy();
        }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
          vm90.$message.destroy();
        }, 1000));
      }
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param95) {
      var vm96 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param95.uuid;
      this.alarmStatus = param95.alarm;
      this.recordStatus = param95.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param95.RecordType;
      param95.recordInterval == 0 && (param95.recordInterval = 1);
      setTimeout(function () {
        vm96.RegisterForm.setFieldsValue({
          NodeIDName: param95.name,
          NodeIDPath: param95.NodeIDPath,
          NodeIDDataType: param95.type,
          NodeIDDataFunType: param95.FunType,
          NodeIDAccessLevel: param95.auth,
          dataUnit: param95.unit,
          NodeIDDec: param95.Description,
          ConversionExpression: param95.conversionExpression
        });
        param95.alarm == 1 ? vm96.RegisterForm.setFieldsValue({
          dataAlarm: param95.alarm.toString(),
          AlarmLevel: param95.alarmLevel.toString(),
          dataRecord: param95.record.toString(),
          AlarmMessage: param95.AlarmMessage,
          AlarmClearMessage: param95.AlarmClearMessage
        }) : param95.record == 1 ? vm96.RegisterForm.setFieldsValue({
          dataAlarm: param95.alarm.toString(),
          dataRecord: param95.record.toString(),
          dataRecordType: param95.RecordType.toString(),
          dataRecordChargeValue: param95.RecordDataCharge.toString(),
          dataRecordTime: param95.recordInterval.toString()
        }) : vm96.RegisterForm.setFieldsValue({
          dataRecord: param95.record.toString(),
          dataAlarm: param95.alarm.toString()
        });
        vm96.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm99 = this;
      this.RegisterForm.validateFields(function (param101) {
        if (!param101) {
          var record102 = {
            uuid: vm99.editingKey,
            muid: vm99.$route.params.uid,
            data: {
              name: vm99.RegisterForm.getFieldValue("NodeIDName"),
              NodeIDPath: vm99.RegisterForm.getFieldValue("NodeIDPath"),
              auth: vm99.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm99.RegisterForm.getFieldValue("NodeIDDataType"),
              FunType: vm99.RegisterForm.getFieldValue("NodeIDDataFunType"),
              unit: vm99.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: vm99.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm99.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm99.RegisterForm.getFieldValue("dataRecord")),
              Description: vm99.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record102.data.alarm == 1 && (record102.data.alarmLevel = parseInt(vm99.RegisterForm.getFieldValue("AlarmLevel")), record102.data.AlarmMessage = vm99.RegisterForm.getFieldValue("AlarmMessage"), record102.data.AlarmClearMessage = vm99.RegisterForm.getFieldValue("AlarmClearMessage"));
          record102.data.record == 1 && (record102.data.recordInterval = parseInt(vm99.RegisterForm.getFieldValue("dataRecordTime")), record102.data.RecordType = parseInt(vm99.RegisterForm.getFieldValue("dataRecordType")), record102.data.recordInterval = parseInt(vm99.RegisterForm.getFieldValue("dataRecordTime")), record102.data.RecordDataCharge = vm99.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm99.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var local103 = vm99;
          module_8.f(record102).then(function (param107) {
            if (param107.data.code == 2002) {
              var local108 = module_4.a(local103.registerGroupDataSource),
                local109 = local108.filter(function (param113) {
                  return local103.editingKey === param113.uuid;
                })[0];
              local109 && (local109.name = local103.RegisterForm.getFieldValue("NodeIDName"), local109.NodeIDPath = local103.RegisterForm.getFieldValue("NodeIDPath"), local109.auth = local103.RegisterForm.getFieldValue("NodeIDAccessLevel"), local109.type = local103.RegisterForm.getFieldValue("NodeIDDataType"), local109.FunType = local103.RegisterForm.getFieldValue("NodeIDDataFunType"), local109.unit = local103.RegisterForm.getFieldValue("dataUnit"), local109.Description = local103.RegisterForm.getFieldValue("NodeIDDec"), local109.conversionExpression = local103.RegisterForm.getFieldValue("ConversionExpression"), local109.alarm = parseInt(local103.RegisterForm.getFieldValue("dataAlarm")), local109.alarmLevel = parseInt(local103.RegisterForm.getFieldValue("AlarmLevel")), local109.AlarmMessage = local103.RegisterForm.getFieldValue("AlarmMessage"), local109.AlarmClearMessage = local103.RegisterForm.getFieldValue("AlarmClearMessage"), local109.record = parseInt(local103.RegisterForm.getFieldValue("dataRecord")), local109.RecordType = parseInt(local103.RegisterForm.getFieldValue("dataRecordType")), local109.recordInterval = parseInt(local103.RegisterForm.getFieldValue("dataRecordTime")), local109.RecordDataCharge = local103.RegisterForm.getFieldValue("dataRecordChargeValue") ? local103.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local103.registerGroupDataSource = local108);
              local103.$message.success(local103.$t("dataModel.saveSuccess"));
              local103.RegisterVisible = false;
            } else local103.$message.error(local103.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record115 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm116 = this;
      vm116.registerGroupDataSource = [];
      module_8.g(record115).then(function (param119) {
        vm116.messageShowLoad = false;
        param119.data.code == 0 && (vm116.registerGroupDataSource = param119.data.list);
      }).catch(function () {
        vm116.messageShowLoad = false;
        vm116.$message.error(vm116.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm121 = this;
      this.RegisterForm.validateFields(function (param123) {
        if (!param123) {
          vm121.messageShowLoad = true;
          var record124 = {
            muid: vm121.$route.params.uid,
            modeltype: 350,
            name: vm121.RegisterForm.getFieldValue("NodeIDName"),
            NodeIDPath: vm121.RegisterForm.getFieldValue("NodeIDPath"),
            auth: vm121.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm121.RegisterForm.getFieldValue("NodeIDDataType"),
            FunType: vm121.RegisterForm.getFieldValue("NodeIDDataFunType"),
            unit: vm121.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm121.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm121.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm121.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm121.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm121.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm121.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm121.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm121.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm121.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm121.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm121.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm121.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm121.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm121.RegisterVisible = false;
          var local125 = vm121;
          module_8.d(record124).then(function (param129) {
            local125.messageShowLoad = false;
            param129.data.code == 2002 ? (local125.NodeIdList(), local125.$message.success(local125.$t("dataModel.saveSuccess"))) : param129.data.code == 2001 ? local125.$message.error(local125.$t("dataModel.modbusModel.RegisterExist")) : local125.$message.error(local125.$t("dataModel.saveFailed"));
          }).catch(function () {
            local125.messageShowLoad = false;
            local125.$message.error(local125.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param131, param132) {
      var vm133 = this,
        record134 = {
          uuid: param131,
          muid: param132
        };
      module_8.e(record134).then(function (param139) {
        param139.data.code == 200 ? (vm133.$message.success(vm133.$t("dataModel.deleteSuccess")), vm133.NodeIdList()) : vm133.$message.error(vm133.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/IEC61850Model");
    },
    alarmCharge: function (param141) {
      this.alarmStatus = parseInt(param141);
      var vm142 = this;
      this.$nextTick(function () {
        vm142.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param145) {
      this.recordStatus = parseInt(param145);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-2a594189.css"></style>
