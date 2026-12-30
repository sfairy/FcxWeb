<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event161) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.opcuaModel.AddData") }}</a-button>
        <a-button type="default" @click="(event163) => (onBlackCLK())">
          <a-icon type="backward">
          </a-icon>
          {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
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
                <template v-for="(event207, event208) in registerGroupColumns">
                  <template>
                    <span :key="event208">
                      {{ $t(event207.slotName) }}</span>
                    </template>
                  </template>
                  <template #filterDropdown="slotProps">
                    <div style="padding: 8px">
                      <a-input :placeholder="&quot;Search &quot;.concat(value170.dataIndex)" :value="value167[0]" v-ant-ref="function(event177){return searchInput=event177;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event179) => (value166(event179.target.value?[event179.target.value]:[]))" @pressEnter="() => (handleSearch(value167,value168,dataIndex))">
                      </a-input>
                      <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value167,value168,dataIndex))">
                        {{ " "+$t("readData.Search")+" " }}</a-button>
                        <a-button size="small" style="width: 90px" @click="() => (handleReset(value169))">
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
                            <template v-for="(event191, event192) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                              <template v-if="event191.toLowerCase()===searchText.toLowerCase()">
                                <mark :key="event192" class="highlight">
                                  {{ $t(event191) }}</mark>
                                </template>
                                <template v-else>
                                  {{ $t(event191) }}</template>
                                </template>
                              </span>
                            </template>
                            <template v-else>
                              {{ " "+$t(slotProps)+" " }}</template>
                            </template>
                            <template #BACnetZone="slotProps">
                              <template v-if="0==slotProps">
                                <span>
                                  {{ $t("dataModel.BACnet.BACnetZoneAI") }}</span>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="1==slotProps">
                                  <span>
                                    {{ $t("dataModel.BACnet.BACnetZoneAO") }}</span>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <template v-if="2==slotProps">
                                    <span>
                                      {{ $t("dataModel.BACnet.BACnetZoneAV") }}</span>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <template v-if="3==slotProps">
                                      <span>
                                        {{ $t("dataModel.BACnet.BACnetZoneBI") }}</span>
                                      </template>
                                      <template v-else>
                                      </template>
                                      <template v-if="4==slotProps">
                                        <span>
                                          {{ $t("dataModel.BACnet.BACnetZoneBO") }}</span>
                                        </template>
                                        <template v-else>
                                        </template>
                                        <template v-if="5==slotProps">
                                          <span>
                                            {{ $t("dataModel.BACnet.BACnetZoneBV") }}</span>
                                          </template>
                                          <template v-else>
                                          </template>
                                          <template v-if="6==slotProps">
                                            <span>
                                              {{ $t("dataModel.BACnet.BACnetZoneMSI") }}</span>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="7==slotProps">
                                              <span>
                                                {{ $t("dataModel.BACnet.BACnetZoneMSO") }}</span>
                                              </template>
                                              <template v-else>
                                              </template>
                                              <template v-if="8==slotProps">
                                                <span>
                                                  {{ $t("dataModel.BACnet.BACnetZoneMSV") }}</span>
                                                </template>
                                                <template v-else>
                                                </template>
                                                <template v-if="9==slotProps">
                                                  <span>
                                                    {{ $t("dataModel.BACnet.BACnetZoneDEV") }}</span>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="10==slotProps">
                                                    <span>
                                                      {{ $t("dataModel.BACnet.BACnetZoneACC") }}</span>
                                                    </template>
                                                    <template v-else>
                                                    </template>
                                                  </template>
                                                  <template #NodeIDDataType="slotProps">
                                                    <template v-if="1==slotProps">
                                                      <span>
                                                        Bit</span>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="2==slotProps">
                                                          <span>
                                                            Int</span>
                                                          </template>
                                                          <template v-else>
                                                            <template v-if="3==slotProps">
                                                              <span>
                                                                Float</span>
                                                              </template>
                                                              <template v-else>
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
                                                                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event205) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                                                      <a-form-item :label="$t(&quot;dataModel.BACnet.BACnetZone&quot;)">
                                                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;BACnetZone&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataAlarm&quot;)}]}]" @change="BACnetZoneCharge">
                                                                          <a-select-option value="0">
                                                                            {{ $t("dataModel.BACnet.BACnetZoneAI") }}</a-select-option>
                                                                            <a-select-option value="1">
                                                                              {{ $t("dataModel.BACnet.BACnetZoneAO") }}</a-select-option>
                                                                              <a-select-option value="2">
                                                                                {{ $t("dataModel.BACnet.BACnetZoneAV") }}</a-select-option>
                                                                                <a-select-option value="3">
                                                                                  {{ $t("dataModel.BACnet.BACnetZoneBI") }}</a-select-option>
                                                                                  <a-select-option value="4">
                                                                                    {{ $t("dataModel.BACnet.BACnetZoneBO") }}</a-select-option>
                                                                                    <a-select-option value="5">
                                                                                      {{ $t("dataModel.BACnet.BACnetZoneBV") }}</a-select-option>
                                                                                      <a-select-option value="6">
                                                                                        {{ $t("dataModel.BACnet.BACnetZoneMSI") }}</a-select-option>
                                                                                        <a-select-option value="7">
                                                                                          {{ $t("dataModel.BACnet.BACnetZoneMSO") }}</a-select-option>
                                                                                          <a-select-option value="8">
                                                                                            {{ $t("dataModel.BACnet.BACnetZoneMSV") }}</a-select-option>
                                                                                            <a-select-option value="9">
                                                                                              {{ $t("dataModel.BACnet.BACnetZoneDEV") }}</a-select-option>
                                                                                              <a-select-option value="10">
                                                                                                {{ $t("dataModel.BACnet.BACnetZoneACC") }}</a-select-option>
                                                                                              </a-select>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;dataModel.BACnet.BACnetAddress&quot;)">
                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;BACnetAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.BACnet.BACnetAddress&quot;),whitespace:true}]}]">
                                                                                              </a-input>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;)">
                                                                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;),whitespace:true}]}]" class="DataType">
                                                                                                <a-select-option value="1">
                                                                                                  Bit</a-select-option>
                                                                                                  <a-select-option value="2">
                                                                                                    Int</a-select-option>
                                                                                                    <a-select-option value="3">
                                                                                                      Float</a-select-option>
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
                                                                                                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecord&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecord&quot;)}]}]" @change="recordCharge">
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
                                                                                                                                    <a-button key="back" @click="(event211) => { RegisterVisible=false; }">
                                                                                                                                      {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                                                    </div>
                                                                                                                                  </a-drawer>
                                                                                                                                </div>
</template>

<script>import * as module_16 from "@/utils/modules/2909.js";
import * as module_17 from "@/utils/runtime/c7eb.js";
import * as module_18 from "@/utils/modules/53ca.js";
import * as module_19 from "@/utils/runtime/1da1.js";
import * as module_20 from "@/api/services/a4cc.js";
import * as module_21 from "@/constants/routes.js";
import * as module_22 from "@/utils/modules/e39e.js";
import * as module_25 from "@/utils/modules/2877.js";
import * as __inline_a4cc from "@/api/services/a4cc.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_62fe from "@/constants/modules/62fe.js";
var list23 = [];
export default {
  name: "BACnetModelNodeID",
  data: function () {
    var vm41 = this;
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      json_fields_cn: {
        "数据名称": "name",
        "数据区域": {
          field: "BacnetZone",
          callback: function (param43) {
            switch (param43) {
              case 0:
                return "AI";
              case 1:
                return "AO";
              case 2:
                return "AV";
              case 3:
                return "BI";
              case 4:
                return "BO";
              case 5:
                return "BV";
              case 6:
                return "MSI";
              case 7:
                return "MSO";
              case 8:
                return "MSV";
              case 9:
                return "DEV";
              case 10:
                return "ACC";
            }
          }
        },
        "数据地址": "BacnetAddress",
        "权限(ReadOnly,ReadWrite)": "auth",
        "类型": {
          field: "type",
          callback: function (param45) {
            switch (param45) {
              case "1":
                return "Bit";
              case "2":
                return "Int";
              case "3":
                return "Float";
            }
          }
        },
        "单位": "unit",
        "转换关系": "conversionExpression",
        "是否告警(是,否)": {
          field: "alarm",
          callback: function (param47) {
            switch (param47) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param49) {
            switch (param49) {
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
          callback: function (param51) {
            switch (param51) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param53) {
            switch (param53) {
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
        "模型类型(勿修改)": "modeltype",
        "数据ID(勿修改)": "uuid"
      },
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      exportName: "BACnet数据模板",
      localUpgradeUrl: module_21.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      DataRecordType: 0,
      importUrl: module_21.ImportNodeID + "/" + this.$route.params.uid,
      registerGroupListTable: true,
      error: "",
      NodeIDAccessLevel: [],
      ShowRegisterLoading: false,
      alarmStatus: 0,
      recordStatus: 0,
      EditForm: this.$form.createForm(this),
      RegisterForm: this.$form.createForm(this),
      selectDataTableUuid: [],
      searchText: "",
      searchInput: null,
      searchedColumn: "",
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
        onFilter: function (param55, param56) {
          return param56.name.toString().toLowerCase().includes(param55.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param59) {
          param59 && setTimeout(function () {
            vm41.searchInput.focus();
          }, 0);
        }
      }, {
        slotName: this.$t("dataModel.BACnet.BACnetZone"),
        scopedSlots: {
          customRender: "BACnetZone",
          title: this.$t("dataModel.BACnet.BACnetZone")
        },
        width: "10%",
        align: "left",
        dataIndex: "BacnetZone"
      }, {
        slotName: this.$t("dataModel.BACnet.BACnetAddress"),
        scopedSlots: {
          customRender: "BACnetAddress",
          title: this.$t("dataModel.BACnet.BACnetAddress")
        },
        width: "8%",
        align: "left",
        dataIndex: "BacnetAddress"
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
      dataSource: list23,
      registerGroupDataSource: [],
      selectedRows: [],
      BACnetZone: 0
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
      var vm61 = this;
      return module_19.a(module_17.a().mark(function fn63() {
        var local64;
        return module_17.a().wrap(function (param67) {
          for (;;) switch (param67.prev = param67.next) {
            case 0:
              return local64 = vm61.registerGroupDataSource.map(function (param69) {
                var record70 = {};
                for (var local71 in vm61.json_fields_cn) {
                  var local72 = vm61.json_fields_cn[local71];
                  if ("string" == typeof local72) record70[local71] = param69[local72];else {
                    if ("object" === module_18.a(local72) && local72.field) {
                      var local73 = param69[local72.field];
                      local72.callback ? record70[local71] = local72.callback(local73) : record70[local71] = local73;
                    }
                  }
                }
                return record70;
              }), param67.next = 3, module_22.b(local64, vm61.json_fields_cn, vm61.exportName, "", false);
            case 3:
            case "end":
              return param67.stop();
          }
        }, fn63);
      }))();
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    isSpec: function (param79) {
      return /[~!@#$%^&*<>|'-]/gi.test(param79);
    },
    isValidateTxtNonSpec: function (param81, param82, param83) {
      if (null != param82 && "" !== param82) {
        var local84 = param82.charAt(0);
        this.isSpec(param82) || -1 !== param82.indexOf(" ") || !isNaN(parseFloat(local84)) && isFinite(local84) ? param83(new Error(this.$t("status.noSpecialCharOrSpace"))) : param83();
      } else param83();
    },
    localUpgradeCharge: function (param89) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param89.file.status) {
        var local90 = param89.file.response;
        this.$message.destroy();
        local90.Code == 0 ? (this.$message.success("".concat(param89.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local90.Code ? this.$message.error("".concat(param89.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param89.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param89.file.status;
      this.messageShowLoad = false;
    },
    handleSearch: function (param93, param94, param95) {
      param94();
      this.searchText = param93[0];
      this.searchedColumn = param95;
    },
    handleReset: function (param99) {
      param99();
      this.searchText = "";
    },
    chargeDataRecordType: function (param101) {
      this.DataRecordType = parseInt(param101);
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
      this.BACnetZone = param103.BacnetZone;
      param103.recordInterval == 0 && (param103.recordInterval = 1);
      setTimeout(function () {
        vm104.RegisterForm.setFieldsValue({
          NodeIDName: param103.name,
          BACnetZone: vm104.BACnetZone.toString(),
          BACnetAddress: param103.BacnetAddress.toString(),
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
              BacnetZone: vm107.BACnetZone,
              BacnetAddress: parseInt(vm107.RegisterForm.getFieldValue("BACnetAddress")),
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
          module_20.g(record110).then(function (param115) {
            if (param115.data.code == 2002) {
              var local116 = module_16.a(local111.registerGroupDataSource),
                local117 = local116.filter(function (param121) {
                  return local111.editingKey === param121.uuid;
                })[0];
              local117 && (local117.name = local111.RegisterForm.getFieldValue("NodeIDName"), local117.BacnetZone = local111.BACnetZone, local117.BacnetAddress = local111.RegisterForm.getFieldValue("BACnetAddress"), local117.auth = local111.RegisterForm.getFieldValue("NodeIDAccessLevel"), local117.type = local111.RegisterForm.getFieldValue("NodeIDDataType"), local117.unit = local111.RegisterForm.getFieldValue("dataUnit"), local117.conversionExpression = local111.RegisterForm.getFieldValue("ConversionExpression"), local117.alarm = parseInt(local111.RegisterForm.getFieldValue("dataAlarm")), local117.alarmLevel = parseInt(local111.RegisterForm.getFieldValue("AlarmLevel")), local117.AlarmMessage = local111.RegisterForm.getFieldValue("AlarmMessage"), local117.AlarmClearMessage = local111.RegisterForm.getFieldValue("AlarmClearMessage"), local117.record = parseInt(local111.RegisterForm.getFieldValue("dataRecord")), local117.RecordType = parseInt(local111.RegisterForm.getFieldValue("dataRecordType")), local117.recordInterval = parseInt(local111.RegisterForm.getFieldValue("dataRecordTime")), local117.RecordDataCharge = local111.RegisterForm.getFieldValue("dataRecordChargeValue") ? local111.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local111.registerGroupDataSource = local116);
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
      module_20.h(record123).then(function (param127) {
        vm124.messageShowLoad = false;
        param127.data.code == 0 && (vm124.registerGroupDataSource = param127.data.list);
      }).catch(function () {
        vm124.messageShowLoad = false;
        vm124.$message.error(vm124.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm129 = this;
      this.RegisterForm.validateFields(function (param131) {
        if (!param131) {
          vm129.messageShowLoad = true;
          var record132 = {
            muid: vm129.$route.params.uid,
            modeltype: 500,
            name: vm129.RegisterForm.getFieldValue("NodeIDName"),
            BacnetZone: vm129.BACnetZone,
            BacnetAddress: parseInt(vm129.RegisterForm.getFieldValue("BACnetAddress")),
            auth: vm129.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm129.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm129.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm129.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm129.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm129.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm129.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm129.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm129.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm129.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm129.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm129.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm129.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm129.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm129.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm129.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm129.RegisterVisible = false;
          var local133 = vm129;
          module_20.e(record132).then(function (param137) {
            local133.messageShowLoad = false;
            param137.data.code == 2002 ? (local133.NodeIdList(), local133.$message.success(local133.$t("dataModel.saveSuccess"))) : param137.data.code == 2001 ? local133.$message.error(local133.$t("dataModel.modbusModel.RegisterExist")) : local133.$message.error(local133.$t("dataModel.saveFailed"));
          }).catch(function () {
            local133.messageShowLoad = false;
            local133.$message.error(local133.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param139, param140) {
      var vm141 = this,
        record142 = {
          uuid: param139,
          muid: param140
        };
      module_20.f(record142).then(function (param147) {
        param147.data.code == 200 ? (vm141.$message.success(vm141.$t("dataModel.deleteSuccess")), vm141.NodeIdList()) : vm141.$message.error(vm141.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/BACnetModel");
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
    BACnetZoneCharge: function (param153) {
      this.BACnetZone = parseInt(param153);
    },
    recordCharge: function (param155) {
      this.recordStatus = parseInt(param155);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-15da4430.css"></style>
