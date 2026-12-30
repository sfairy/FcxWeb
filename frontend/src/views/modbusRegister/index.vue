<template>
<div>
  <template v-if="registerGroupListTable">
  </template>
  <template v-else>
    <a-card style="min-height: 400px">
      <a-space class="operator">
        <a-button type="primary" @click="addRegister">
          <a-icon type="folder-add">
          </a-icon>
          {{ " "+$t("dataModel.modbusModel.add") }}</a-button>
          <a-divider type="vertical">
          </a-divider>
          <a-button type="primary" @click="handleExport">
            <a-icon type="export">
            </a-icon>
            {{ $t("dataModel.export") }}</a-button>
            <a-divider type="vertical">
            </a-divider>
            <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" @change="localUpgradeCharge">
              <a-button type="default">
                <a-icon type="import">
                </a-icon>
                {{ " "+$t("dataModel.import")+" " }}</a-button>
              </a-upload>
              <a-divider type="vertical">
              </a-divider>
              <a-button type="danger" :disabled="0==selectDataTableUuid.length" @click="deleteRecord">
                <a-icon type="delete">
                </a-icon>
                {{ " "+$t("dataModel.delete")+" " }}</a-button>
                <a-divider type="vertical">
                </a-divider>
                <a-button type="link" @click="(event237) => { registerGroupListTable=true; }">
                  <a-icon type="backward">
                  </a-icon>
                  {{ " "+$t("dataModel.modbusModel.Back") }}</a-button>
                </a-space>
                <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                  <a-table :loading="false" :pagination="pagination" row-key="uuid" :row-selection="rowSelection" :columns="columns" :data-source="dataSource" class="ant-table-tbody">
                    <template v-for="(event273, event274) in columns">
                      <template>
                        <span :key="event274">
                          {{ $t(event273.slotName) }}</span>
                        </template>
                      </template>
                      <template #filterDropdown="slotProps">
                        <div style="padding: 8px">
                          <a-input :placeholder="&quot;Search &quot;.concat(value244.dataIndex)" :value="value241[0]" v-ant-ref="function(event251){return searchInput=event251;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event253) => (value240(event253.target.value?[event253.target.value]:[]))" @pressEnter="() => (handleSearch(value241,value242,dataIndex))">
                          </a-input>
                          <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value241,value242,dataIndex))">
                            {{ " "+$t("readData.Search")+" " }}</a-button>
                            <a-button size="small" style="width: 90px" @click="() => (handleReset(value243))">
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
                                <template v-for="(event265, event266) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                                  <template v-if="event265.toLowerCase()===searchText.toLowerCase()">
                                    <mark :key="event266" class="highlight">
                                      {{ $t(event265) }}</mark>
                                    </template>
                                    <template v-else>
                                      {{ $t(event265) }}</template>
                                    </template>
                                  </span>
                                </template>
                                <template v-else>
                                  {{ " "+$t(slotProps)+" " }}</template>
                                </template>
                                <template #action="slotProps">
                                  <div class="editable-row-operations">
                                    <span>
                                      <a @click="() => (edit(slotIndex))">
                                        <a-icon type="edit">
                                        </a-icon>
                                        {{ " "+$t("dataModel.edit") }}</a>
                                      </span>
                                    </div>
                                  </template>
                                </a-table>
                              </a-spin>
                              <div>
                                <a-spin size="large" :spinning="ShowRegisterLoading" tip="Loading..." style="z-index: 9999; margin-top: -600px">
                                  <a-drawer :title="isEditRegisterTrue?$t(&quot;dataModel.EditDataModel&quot;):$t(&quot;dataModel.modbusModel.add&quot;)" width="720" :visible="editVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                                    <a-form :form="EditForm" layout="vertical">
                                      <a-row gutter="16">
                                        <a-col span="10">
                                          <a-form-item :label="$t(&quot;dataModel.editData.dataName&quot;)">
                                            <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;)}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="6">
                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.RegisterAddr&quot;)">
                                            <a-input v-decorator="[&quot;registerAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.RegisterAddr&quot;)}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;dataModel.editData.dataType&quot;)">
                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;dataType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataType&quot;)}]}]" @change="changeDataType">
                                              <a-select-option value="Short">
                                                Signed</a-select-option>
                                                <a-select-option value="Unsigned short">
                                                  Unsigned</a-select-option>
                                                  <a-select-option value="Long">
                                                    Long</a-select-option>
                                                    <a-select-option value="Float">
                                                      Float</a-select-option>
                                                      <a-select-option value="Long64">
                                                        Long64</a-select-option>
                                                        <a-select-option value="Float64">
                                                          Float64</a-select-option>
                                                        </a-select>
                                                      </a-form-item>
                                                    </a-col>
                                                  </a-row>
                                                  <a-row gutter="16">
                                                    <template v-if="&quot;Long&quot;==dataType||&quot;Float&quot;==dataType">
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;dataModel.editData.DataOrder&quot;)">
                                                          <a-select autocomplete="autocomplete" v-decorator="[&quot;ByteOrder&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.DataOrder&quot;)}]}]">
                                                            <a-select-option value="ABCD">
                                                              ABCD</a-select-option>
                                                              <a-select-option value="CDAB">
                                                                CDAB</a-select-option>
                                                                <a-select-option value="BADC">
                                                                  BADC</a-select-option>
                                                                  <a-select-option value="DCBA">
                                                                    DCBA</a-select-option>
                                                                  </a-select>
                                                                </a-form-item>
                                                                <a-form-item :label="$t(&quot;dataModel.editData.floatCount&quot;)">
                                                                  <a-input autocomplete="autocomplete" v-decorator="[&quot;FloatAccuracy&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.floatCount&quot;)}],initialValue:&quot;2&quot;}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                            </template>
                                                            <template v-else>
                                                            </template>
                                                            <template v-if="&quot;Long64&quot;==dataType||&quot;Float64&quot;==dataType">
                                                              <a-col span="12">
                                                                <a-form-item :label="$t(&quot;dataModel.editData.DataOrder&quot;)">
                                                                  <a-select autocomplete="autocomplete" v-decorator="[&quot;ByteOrder&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.DataOrder&quot;)}]}]">
                                                                    <a-select-option value="ABCDEFGH">
                                                                      ABCDEFGH</a-select-option>
                                                                      <a-select-option value="GHEFCDAB">
                                                                        GHEFCDAB</a-select-option>
                                                                        <a-select-option value="BADCFEHG">
                                                                          BADCFEHG</a-select-option>
                                                                          <a-select-option value="HGFEDCBA">
                                                                            HGFEDCBA</a-select-option>
                                                                          </a-select>
                                                                        </a-form-item>
                                                                        <a-form-item :label="$t(&quot;dataModel.editData.floatCount&quot;)">
                                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;FloatAccuracy&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.floatCount&quot;)}],initialValue:&quot;2&quot;}]">
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                    </template>
                                                                    <template v-else>
                                                                    </template>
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
                                                                        <a-form-item :label="$t(&quot;dataModel.editData.dataAuth&quot;)">
                                                                          <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAuth&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataAuth&quot;)}]}]">
                                                                            <a-select-option value="ReadOnly">
                                                                              ReadOnly</a-select-option>
                                                                              <a-select-option value="ReadWrite">
                                                                                ReadWrite</a-select-option>
                                                                              </a-select>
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
                                                                                                                    </div>
                                                                                                                  </template>
                                                                                                                </a-row>
                                                                                                              </a-form>
                                                                                                              <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                                                                                                <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event277) => (save())">
                                                                                                                  {{ " "+(isEditRegisterTrue?$t("device.EditButton"):$t("dataModel.modbusModel.add"))+" " }}
                                                                                                                </a-button>
                                                                                                                <a-button @click="onClose">
                                                                                                                  {{ " "+$t("device.CancelButton")+" " }}</a-button>
                                                                                                                </div>
                                                                                                              </a-drawer>
                                                                                                            </a-spin>
                                                                                                          </div>
                                                                                                        </a-card>
                                                                                                      </template>
                                                                                                      <template v-if="registerGroupListTable">
                                                                                                        <a-card style="min-height: 400px">
                                                                                                          <a-space class="operator">
                                                                                                            <a-button type="primary" @click="(event279) => { RegisterVisible=true,isEditTrue=false; }">
                                                                                                              <a-icon type="plus">
                                                                                                              </a-icon>
                                                                                                              {{ " "+$t("dataModel.modbusModel.RegisterGroup") }}</a-button>
                                                                                                              <a-button type="default" @click="(event281) => (onBlackCLK())">
                                                                                                                <a-icon type="backward">
                                                                                                                </a-icon>
                                                                                                                {{ " "+$t("dataModel.modbusModel.Back") }}</a-button>
                                                                                                              </a-space>
                                                                                                              <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                                                                                                                <a-table :pagination="pagination" row-key="uuid" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                                                                                                                  <template v-for="(event291, event292) in registerGroupColumns">
                                                                                                                    <template>
                                                                                                                      <span :key="event292">
                                                                                                                        {{ $t(event291.slotName) }}</span>
                                                                                                                      </template>
                                                                                                                    </template>
                                                                                                                    <template #function="slotProps">
                                                                                                                      <template v-if="1==slotProps">
                                                                                                                        <span>
                                                                                                                          {{ " 0"+slotProps+" "+$t("dataModel.modbusModel.FunctionReadCoils") }}
                                                                                                                        </span>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <template v-if="2==slotProps">
                                                                                                                          <span>
                                                                                                                            {{ " 0"+slotProps+" "+$t("dataModel.modbusModel.FunctionReadDisCrete") }}
                                                                                                                          </span>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                          <template v-if="3==slotProps">
                                                                                                                            <span>
                                                                                                                              {{ " 0"+slotProps+" "+$t("dataModel.modbusModel.FunctionReadHoldingRegisters") }}
                                                                                                                            </span>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                            <template v-if="4==slotProps">
                                                                                                                              <span>
                                                                                                                                {{ " 0"+slotProps+" "+$t("dataModel.modbusModel.FunctionReadInputRegisters") }}
                                                                                                                              </span>
                                                                                                                            </template>
                                                                                                                            <template v-else>
                                                                                                                            </template>
                                                                                                                          </template>
                                                                                                                        </template>
                                                                                                                      </template>
                                                                                                                    </template>
                                                                                                                    <template #action="slotProps">
                                                                                                                      <div class="editable-row-operations">
                                                                                                                        <span>
                                                                                                                          <a @click="() => (editRegisterConfig(slotIndex))">
                                                                                                                            <a-icon type="edit">
                                                                                                                            </a-icon>
                                                                                                                            {{ " "+$t("dataModel.modbusModel.edit") }}</a>
                                                                                                                          </span>
                                                                                                                          <a-divider type="vertical">
                                                                                                                          </a-divider>
                                                                                                                          <span>
                                                                                                                            <a @click="() => (registerConfig(slotIndex.uuid))">
                                                                                                                              <a-icon type="caret-right">
                                                                                                                              </a-icon>
                                                                                                                              {{ " "+$t("dataModel.modbusModel.RegisterGroupConfig") }}</a>
                                                                                                                            </span>
                                                                                                                            <a-divider type="vertical">
                                                                                                                            </a-divider>
                                                                                                                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event289) => (deleteRegisterGroupRecord(slotIndex.uuid))">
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
                                                                                                                  </template>
                                                                                                                  <template v-else>
                                                                                                                  </template>
                                                                                                                  <a-modal size="large" :bodyStyle="{width:&quot;800px&quot;,height:&quot;210px&quot;}" :title="isEditTrue?$t(&quot;dataModel.modbusModel.EditRegisterGroup&quot;):$t(&quot;dataModel.modbusModel.RegisterGroup&quot;)" on-ok="handleOk" v-model="RegisterVisible">
                                                                                                                    <template>
                                                                                                                      <div>
                                                                                                                        <a-button key="submit" type="primary" @click="addRegisterGroup">
                                                                                                                          {{ " "+$t("component.deviceDataModel.submit")+" " }}</a-button>
                                                                                                                          <a-button key="back" @click="(event297) => { RegisterVisible=false; }">
                                                                                                                            {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <a-form :form="RegisterForm" layout="vertical" @submit="addRegisterGroup">
                                                                                                                          <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                                                                                                          </a-alert>
                                                                                                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.RegisterGroupName&quot;)" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;RegisterGroupName&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.RegisterGroupName&quot;),whitespace:true}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.RegisterFunction&quot;)" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                            <a-select v-decorator="[&quot;RegisterFunction&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.RegisterFunction&quot;),whitespace:true}]}]">
                                                                                                                              <a-select-option value="1">
                                                                                                                                {{ " 01 "+$t("dataModel.modbusModel.FunctionReadCoils")+" " }}
                                                                                                                              </a-select-option>
                                                                                                                              <a-select-option value="2">
                                                                                                                                {{ " 02 "+$t("dataModel.modbusModel.FunctionReadDisCrete")+" " }}
                                                                                                                              </a-select-option>
                                                                                                                              <a-select-option value="3">
                                                                                                                                {{ " 03 "+$t("dataModel.modbusModel.FunctionReadHoldingRegisters")+" " }}
                                                                                                                              </a-select-option>
                                                                                                                              <a-select-option value="4">
                                                                                                                                {{ " 04 "+$t("dataModel.modbusModel.FunctionReadInputRegisters")+" " }}
                                                                                                                              </a-select-option>
                                                                                                                            </a-select>
                                                                                                                          </a-form-item>
                                                                                                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.RegisterStartAddress&quot;)" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;RegisterStartAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.RegisterStartAddress&quot;),whitespace:true}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.RegisterCount&quot;)" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;RegisterCount&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.RegisterCount&quot;),whitespace:true}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-form>
                                                                                                                      </a-modal>
                                                                                                                    </div>
</template>

<script>import * as module_4 from "@/utils/modules/2909.js";
import * as module_5 from "@/utils/runtime/c7eb.js";
import * as module_6 from "@/utils/modules/53ca.js";
import * as module_7 from "@/utils/runtime/1da1.js";
import * as module_8 from "@/api/services/63c5.js";
import * as module_9 from "@/constants/routes.js";
import * as module_10 from "@/utils/modules/e39e.js";
import * as module_13 from "@/utils/modules/2877.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_c2a9 from "@/constants/modules/c2a9.js";
var list11 = [];
export default {
  name: "ModbusModelRegister",
  data: function () {
    var vm29 = this;
    return {
      isEditRegisterTrue: true,
      isEditTrue: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      localUpgradeUrl: module_9.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      DataRecordType: 0,
      dataRecordExactlyInterval: 0,
      registerGroupListTable: true,
      error: "",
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
      registerUUID: "",
      RegisterVisible: false,
      editVisible: false,
      messageShowLoad: false,
      RegisterMessageShowLoad: false,
      json_fields_cn: {
        "数据名称": "name",
        "寄存器地址": "registerAddress",
        "权限(ReadOnly,ReadWrite)": "auth",
        "类型": "type",
        "字节序": "ByteOrder",
        "单位": "unit",
        "转换关系": "conversionExpression",
        "是否告警(是,否)": {
          field: "alarm",
          callback: function (param31) {
            switch (param31) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param33) {
            switch (param33) {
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
          callback: function (param35) {
            switch (param35) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param37) {
            switch (param37) {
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
      exportName: "modbus数据模板",
      columns: [{
        slotName: this.$t("dataModel.oidName"),
        scopedSlots: {
          filterDropdown: "filterDropdown",
          filterIcon: "filterIcon",
          customRender: "oidName",
          title: this.$t("dataModel.oidName")
        },
        width: "20%",
        dataIndex: "name",
        onFilter: function (param39, param40) {
          return param40.name.toString().toLowerCase().includes(param39.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param43) {
          param43 && setTimeout(function () {
            vm29.searchInput.focus();
          }, 0);
        }
      }, {
        slotName: this.$t("dataModel.modbusModel.RegisterAddress"),
        scopedSlots: {
          customRender: "RegisterAddress",
          title: this.$t("dataModel.modbusModel.RegisterAddress")
        },
        width: "20%",
        align: "center",
        dataIndex: "registerAddress"
      }, {
        slotName: this.$t("dataModel.oidType"),
        scopedSlots: {
          customRender: "oidType",
          title: this.$t("dataModel.oidType")
        },
        width: "15%",
        align: "center",
        dataIndex: "type"
      }, {
        slotName: this.$t("dataModel.oidAuth"),
        scopedSlots: {
          customRender: "oidAuth",
          title: this.$t("dataModel.oidAuth")
        },
        width: "15%",
        align: "center",
        dataIndex: "auth"
      }, {
        slotName: this.$t("dataModel.DataUnit"),
        scopedSlots: {
          customRender: "dataUnit",
          title: this.$t("dataModel.DataUnit")
        },
        width: "10%",
        align: "center",
        dataIndex: "unit"
      }, {
        title: this.$t("dataModel.modelTableOpt"),
        width: "15%",
        scopedSlots: {
          customRender: "action"
        }
      }],
      registerGroupColumns: [{
        slotName: this.$t("dataModel.modbusModel.RegisterGroupName"),
        scopedSlots: {
          customRender: "name",
          title: this.$t("dataModel.modbusModel.RegisterGroupName")
        },
        width: "10%",
        dataIndex: "name"
      }, {
        slotName: this.$t("dataModel.modbusModel.RegisterFunction"),
        scopedSlots: {
          customRender: "function",
          title: this.$t("dataModel.modbusModel.RegisterFunction")
        },
        width: "10%",
        align: "left",
        dataIndex: "function"
      }, {
        slotName: this.$t("dataModel.modbusModel.RegisterStartAddress"),
        scopedSlots: {
          customRender: "registerStart",
          title: this.$t("dataModel.modbusModel.RegisterStartAddress")
        },
        width: "10%",
        align: "center",
        dataIndex: "registerStart"
      }, {
        slotName: this.$t("dataModel.modbusModel.RegisterCount"),
        scopedSlots: {
          customRender: "registerCount",
          title: this.$t("dataModel.modbusModel.RegisterCount")
        },
        width: "10%",
        align: "center",
        dataIndex: "registerCount"
      }, {
        title: this.$t("dataModel.modelTableOpt"),
        width: "20%",
        scopedSlots: {
          customRender: "action"
        }
      }],
      dataSource: list11,
      dataType: "Short",
      registerGroupDataSource: [],
      selectedRows: []
    };
  },
  created: function () {
    this.registerGroupList();
    this.registerGroupListTable = true;
  },
  activated: function () {},
  mounted: function () {},
  computed: {},
  authorize: {
    deleteRecord: "delete",
    deleteRegisterGroupRecord: "delete"
  },
  methods: {
    handleExport: function () {
      var vm45 = this;
      return module_7.a(module_5.a().mark(function fn47() {
        var local48;
        return module_5.a().wrap(function (param51) {
          for (;;) switch (param51.prev = param51.next) {
            case 0:
              return local48 = vm45.dataSource.map(function (param53) {
                var record54 = {};
                for (var local55 in vm45.json_fields_cn) {
                  var local56 = vm45.json_fields_cn[local55];
                  if ("string" == typeof local56) record54[local55] = param53[local56];else {
                    if ("object" === module_6.a(local56) && local56.field) {
                      var local57 = param53[local56.field];
                      local56.callback ? record54[local55] = local56.callback(local57) : record54[local55] = local57;
                    }
                  }
                }
                return record54;
              }), param51.next = 3, module_10.b(local48, vm45.json_fields_cn, vm45.exportName, "", false);
            case 3:
            case "end":
              return param51.stop();
          }
        }, fn47);
      }))();
    },
    isSpec: function (param63) {
      return /[~!@#$%^&*<>|'-]/gi.test(param63);
    },
    isValidateTxtNonSpec: function (param65, param66, param67) {
      if (null != param66 && "" !== param66) {
        var local68 = param66.charAt(0);
        this.isSpec(param66) || -1 !== param66.indexOf(" ") || !isNaN(parseFloat(local68)) && isFinite(local68) ? param67(new Error(this.$t("status.noSpecialCharOrSpace"))) : param67();
      } else param67();
    },
    handleSearch: function (param73, param74, param75) {
      param74();
      this.searchText = param73[0];
      this.searchedColumn = param75;
    },
    handleReset: function (param79) {
      param79();
      this.searchText = "";
    },
    localUpgradeCharge: function (param81) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param81.file.status) {
        var local82 = param81.file.response;
        local82.Code == 0 ? (this.$message.success("".concat(param81.file.name, " ") + this.$t("dataModel.importSuccess")), this.registerAddressList(this.registerUUID)) : -2 == local82.Code ? this.$message.error("".concat(param81.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param81.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param81.file.status;
      this.messageShowLoad = false;
    },
    onCellChange: function (param85, param86) {
      var record87 = {
          uuid: param85.uuid,
          name: param86.target.value,
          auth: param85.auth,
          type: param85.type,
          ByteOrder: param85.ByteOrder,
          unit: param85.unit,
          conversionExpression: param85.conversionExpression,
          alarm: param85.alarm,
          alarmLevel: param85.alarmLevel,
          AlarmMessage: param85.AlarmMessage,
          AlarmClearMessage: param85.AlarmClearMessage,
          record: param85.record,
          RecordType: param85.RecordType,
          recordInterval: param85.recordInterval,
          RecordDataCharge: param85.RecordDataCharge
        },
        vm88 = this;
      module_8.l(record87).then(function (param93) {
        if (param93.data.code == 200) {
          var local94 = module_4.a(vm88.dataSource),
            local95 = local94.filter(function (param99) {
              return vm88.editingKey === param99.uuid;
            })[0];
          local95 && (local95.name = param86.target.value, local95.auth = param85.auth, local95.type = param85.type, local95.ByteOrder = param85.ByteOrder, local95.unit = param85.unit, local95.conversionExpression = param85.conversionExpression, local95.alarm = param85.alarm, local95.alarmLevel = param85.alarmLevel, local95.AlarmMessage = param85.AlarmMessage, local95.AlarmClearMessage = param85.AlarmClearMessage, local95.record = param85.record, local95.RecordType = param85.RecordType, local95.recordInterval = param85.recordInterval, local95.RecordDataCharge = param85.RecordDataCharge, vm88.dataSource = local94);
          vm88.editVisible = false;
        } else vm88.$message.error(vm88.$t("dataModel.saveFailed"));
      });
    },
    changeDataType: function (param101) {
      this.dataType = param101;
    },
    onClose: function () {
      this.editVisible = false;
    },
    findDataTableSelectIndex: function (param103) {
      for (var local104 = 0; local104 < this.selectDataTableUuid.length; local104++) if (this.selectDataTableUuid[local104] == param103) return local104;
      return -1;
    },
    onDataTableSelect: function (param107, param108, param109) {
      if (param108) this.selectDataTableUuid.push(param107.uuid);else {
        var local110 = this.findDataTableSelectIndex(param107.uuid);
        -1 != local110 && this.selectDataTableUuid.splice(local110, 1);
      }
    },
    onDataTableSelectAll: function (param115, param116, param117) {
      if (param115) for (var local118 = 0; local118 < param116.length; local118++) {
        -1 == this.findDataTableSelectIndex(param116[local118].uuid) && this.selectDataTableUuid.push(param116[local118].uuid);
      } else for (var local119 = 0; local119 < param117.length; local119++) {
        var local120 = this.findDataTableSelectIndex(param117[local119].uuid);
        -1 != local120 && this.selectDataTableUuid.splice(local120, 1);
      }
    },
    addRegister: function () {
      this.isEditRegisterTrue = false;
      this.editVisible = true;
    },
    edit: function (param127) {
      var vm128 = this;
      this.isEditRegisterTrue = true;
      this.editingKey = param127.uuid;
      this.alarmStatus = param127.alarm;
      this.recordStatus = param127.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param127.RecordType;
      param127.recordInterval == 0 && (param127.recordInterval = 1);
      this.dataType = param127.type;
      setTimeout(function () {
        vm128.EditForm.setFieldsValue({
          name: param127.name,
          registerAddress: param127.registerAddress.toString(),
          dataType: param127.type,
          dataAuth: param127.auth,
          dataUnit: param127.unit,
          NodeIDDec: param127.Description,
          FloatAccuracy: param127.FloatAccuracy,
          ConversionExpression: param127.conversionExpression
        });
        "Long" != param127.type && "Float" != param127.type && "Float64" != param127.type && "Long64" != param127.type || vm128.EditForm.setFieldsValue({
          ByteOrder: param127.ByteOrder
        });
        param127.alarm == 1 ? vm128.EditForm.setFieldsValue({
          dataAlarm: param127.alarm.toString(),
          AlarmLevel: param127.alarmLevel.toString(),
          dataRecord: param127.record.toString(),
          AlarmMessage: param127.AlarmMessage,
          AlarmClearMessage: param127.AlarmClearMessage
        }) : param127.record == 1 ? vm128.EditForm.setFieldsValue({
          dataAlarm: param127.alarm.toString(),
          dataRecord: param127.record.toString(),
          dataRecordType: param127.RecordType.toString(),
          dataRecordChargeValue: param127.RecordDataCharge.toString(),
          dataRecordExactlyInterval: void 0 !== param127.RecordDataTimely ? param127.RecordDataTimely.toString() : "",
          dataRecordTime: param127.recordInterval.toString()
        }) : vm128.EditForm.setFieldsValue({
          dataRecord: param127.record.toString(),
          dataAlarm: param127.alarm.toString()
        });
        vm128.ShowRegisterLoading = false;
      }, 1000);
      this.editVisible = true;
    },
    save: function () {
      var vm131 = this;
      if (this.isEditRegisterTrue) this.EditForm.validateFields(function (param135) {
        if (!param135) {
          var record136 = {
              uuid: vm131.editingKey,
              name: vm131.EditForm.getFieldValue("name"),
              registerAddress: parseInt(vm131.EditForm.getFieldValue("registerAddress")),
              auth: vm131.EditForm.getFieldValue("dataAuth"),
              type: vm131.EditForm.getFieldValue("dataType"),
              ByteOrder: vm131.EditForm.getFieldValue("ByteOrder"),
              unit: vm131.EditForm.getFieldValue("dataUnit"),
              conversionExpression: vm131.EditForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm131.EditForm.getFieldValue("dataAlarm")),
              alarmLevel: parseInt(vm131.EditForm.getFieldValue("AlarmLevel")),
              AlarmMessage: vm131.EditForm.getFieldValue("AlarmMessage"),
              AlarmClearMessage: vm131.EditForm.getFieldValue("AlarmClearMessage"),
              record: parseInt(vm131.EditForm.getFieldValue("dataRecord")),
              RecordType: parseInt(vm131.EditForm.getFieldValue("dataRecordType")),
              recordInterval: parseInt(vm131.EditForm.getFieldValue("dataRecordTime")),
              FloatAccuracy: vm131.EditForm.getFieldValue("FloatAccuracy"),
              RecordDataCharge: vm131.EditForm.getFieldValue("dataRecordChargeValue") ? vm131.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
              RecordDataTimely: vm131.EditForm.getFieldValue("dataRecordExactlyInterval") ? vm131.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
            },
            local137 = vm131;
          module_8.l(record136).then(function (param141) {
            if (param141.data.code == 200) {
              var local142 = module_4.a(local137.dataSource),
                local143 = local142.filter(function (param147) {
                  return local137.editingKey === param147.uuid;
                })[0];
              local143 && (local143.name = local137.EditForm.getFieldValue("name"), local143.registerAddress = local137.EditForm.getFieldValue("registerAddress"), local143.auth = local137.EditForm.getFieldValue("dataAuth"), local143.type = local137.EditForm.getFieldValue("dataType"), local143.ByteOrder = local137.EditForm.getFieldValue("ByteOrder"), local143.unit = local137.EditForm.getFieldValue("dataUnit"), local143.conversionExpression = local137.EditForm.getFieldValue("ConversionExpression"), local143.alarm = parseInt(local137.EditForm.getFieldValue("dataAlarm")), local143.alarmLevel = parseInt(local137.EditForm.getFieldValue("AlarmLevel")), local143.AlarmMessage = local137.EditForm.getFieldValue("AlarmMessage"), local143.AlarmClearMessage = local137.EditForm.getFieldValue("AlarmClearMessage"), local143.record = parseInt(local137.EditForm.getFieldValue("dataRecord")), local143.RecordType = parseInt(local137.EditForm.getFieldValue("dataRecordType")), local143.recordInterval = parseInt(local137.EditForm.getFieldValue("dataRecordTime")), local143.FloatAccuracy = local137.EditForm.getFieldValue("FloatAccuracy"), local143.RecordDataCharge = local137.EditForm.getFieldValue("dataRecordChargeValue") ? local137.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", local143.RecordDataTimely = local137.EditForm.getFieldValue("dataRecordExactlyInterval") ? local137.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : "", local137.dataSource = local142);
              local137.$message.success(local137.$t("dataModel.saveSuccess"));
              local137.editVisible = false;
            } else local137.$message.error(local137.$t("dataModel.saveFailed"));
          });
        }
      });else {
        var vm132 = this;
        this.EditForm.validateFields(function (param149) {
          if (!param149) {
            var record150 = {
              registerGroupUuid: vm131.registerUUID,
              muid: vm131.$route.params.uid,
              name: vm131.EditForm.getFieldValue("name"),
              registerAddress: parseInt(vm131.EditForm.getFieldValue("registerAddress")),
              auth: vm131.EditForm.getFieldValue("dataAuth"),
              type: vm131.EditForm.getFieldValue("dataType"),
              ByteOrder: vm131.EditForm.getFieldValue("ByteOrder"),
              unit: vm131.EditForm.getFieldValue("dataUnit"),
              conversionExpression: vm131.EditForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm131.EditForm.getFieldValue("dataAlarm")),
              alarmLevel: parseInt(vm131.EditForm.getFieldValue("AlarmLevel")),
              AlarmMessage: vm131.EditForm.getFieldValue("AlarmMessage"),
              AlarmClearMessage: vm131.EditForm.getFieldValue("AlarmClearMessage"),
              record: parseInt(vm131.EditForm.getFieldValue("dataRecord")),
              RecordType: parseInt(vm131.EditForm.getFieldValue("dataRecordType")),
              recordInterval: parseInt(vm131.EditForm.getFieldValue("dataRecordTime")),
              FloatAccuracy: vm131.EditForm.getFieldValue("FloatAccuracy"),
              RecordDataCharge: vm131.EditForm.getFieldValue("dataRecordChargeValue") ? vm131.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
              RecordDataTimely: vm131.EditForm.getFieldValue("dataRecordExactlyInterval") ? vm131.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
            };
            module_8.j(record150).then(function (param153) {
              param153.data.code == 200 ? (vm132.registerAddressList(vm132.registerUUID), vm132.$message.success(vm132.$t("dataModel.saveSuccess")), vm132.editVisible = false) : vm132.$message.error(vm132.$t("dataModel.saveFailed"));
            });
          }
        });
      }
    },
    addRegisterGroup: function () {
      var vm155 = this;
      this.isEditTrue ? this.RegisterForm.validateFields(function (param157) {
        if (!param157) {
          var record158 = {
              uuid: vm155.registerUUID,
              name: vm155.RegisterForm.getFieldValue("RegisterGroupName"),
              function: parseInt(vm155.RegisterForm.getFieldValue("RegisterFunction")),
              registerStart: parseInt(vm155.RegisterForm.getFieldValue("RegisterStartAddress")),
              registerCount: parseInt(vm155.RegisterForm.getFieldValue("RegisterCount"))
            },
            instance159 = new RegExp(/^[0-9]*$/);
          if (!instance159.test(record158.registerCount) || !instance159.test(record158.registerStart)) return void vm155.$message.error(vm155.$t("dataModel.modbusModel.MustBeNumber"));
          if (record158.registerCount > 125 || record158.registerCount <= 0 || !instance159.test(record158.registerCount) || !instance159.test(record158.registerStart)) return void vm155.$message.error(vm155.$t("dataModel.modbusModel.RegisterQuantityError"));
          vm155.RegisterVisible = false;
          var local160 = vm155;
          vm155.messageShowLoad = true;
          module_8.h(record158).then(function (param165) {
            local160.messageShowLoad = false;
            param165.data.code == 2002 ? (local160.registerGroupList(), local160.$message.success(local160.$t("dataModel.saveSuccess"))) : param165.data.code == 2001 ? local160.$message.error(local160.$t("dataModel.modbusModel.RegisterExist")) : local160.$message.error(local160.$t("dataModel.saveFailed"));
          }).catch(function () {
            local160.messageShowLoad = false;
            local160.$message.error(local160.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.RegisterForm.validateFields(function (param167) {
        if (!param167) {
          var record168 = {
              muid: vm155.$route.params.uid,
              name: vm155.RegisterForm.getFieldValue("RegisterGroupName"),
              function: parseInt(vm155.RegisterForm.getFieldValue("RegisterFunction")),
              registerStart: parseInt(vm155.RegisterForm.getFieldValue("RegisterStartAddress")),
              registerCount: parseInt(vm155.RegisterForm.getFieldValue("RegisterCount"))
            },
            instance169 = new RegExp(/^[0-9]*$/);
          if (!instance169.test(record168.registerCount) || !instance169.test(record168.registerStart)) return void vm155.$message.error(vm155.$t("dataModel.modbusModel.MustBeNumber"));
          if (record168.registerCount > 125 || record168.registerCount <= 0 || !instance169.test(record168.registerCount) || !instance169.test(record168.registerStart)) return void vm155.$message.error(vm155.$t("dataModel.modbusModel.RegisterQuantityError"));
          vm155.RegisterVisible = false;
          var local170 = vm155;
          vm155.messageShowLoad = true;
          module_8.f(record168).then(function (param175) {
            local170.messageShowLoad = false;
            param175.data.code == 2002 ? (local170.registerGroupList(), local170.$message.success(local170.$t("dataModel.saveSuccess"))) : param175.data.code == 2001 ? local170.$message.error(local170.$t("dataModel.modbusModel.RegisterExist")) : local170.$message.error(local170.$t("dataModel.saveFailed"));
          }).catch(function () {
            local170.messageShowLoad = false;
            local170.$message.error(local170.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    registerGroupList: function () {
      var vm177 = this;
      this.messageShowLoad = true;
      vm177.registerGroupDataSource = [];
      var record178 = {
        muid: this.$route.params.uid
      };
      module_8.i(record178).then(function (param181) {
        vm177.messageShowLoad = false;
        vm177.registerGroupDataSource = null == param181.data.list ? [] : param181.data.list;
      });
    },
    deleteRegisterGroupRecord: function (param183) {
      var vm184 = this,
        record185 = {
          uuid: param183
        };
      this.messageShowLoad = true;
      module_8.g(record185).then(function (param189) {
        param189.data.code == 0 ? (vm184.registerGroupDataSource = vm184.registerGroupDataSource.filter(function (param191) {
          return param191.uuid !== param183;
        }), vm184.selectedRows = vm184.selectedRows.filter(function (param193) {
          return param193.uuid !== param183;
        }), vm184.$message.success(vm184.$t("dataModel.modbusModel.RegisterDeLSuccess"))) : param189.data.code == 2002 && vm184.$message.success(vm184.$t("dataModel.modbusModel.RegisterDeLFailed"));
        vm184.messageShowLoad = false;
      });
    },
    registerConfig: function (param195) {
      this.registerGroupListTable = false;
      this.registerUUID = param195;
      this.registerAddressList(param195);
    },
    editRegisterConfig: function (param197) {
      this.isEditTrue = true;
      this.registerUUID = param197.uuid;
      this.RegisterVisible = true;
      var vm198 = this;
      setTimeout(function () {
        vm198.RegisterForm.setFieldsValue({
          RegisterGroupName: param197.name,
          RegisterFunction: param197.function.toString(),
          RegisterStartAddress: param197.registerStart.toString(),
          RegisterCount: param197.registerCount.toString()
        });
      }, 100);
    },
    registerAddressList: function (param201) {
      this.messageShowLoad = true;
      var vm202 = this;
      vm202.dataSource = [];
      var record203 = {
        uuid: param201
      };
      module_8.m(record203).then(function (param207) {
        vm202.dataSource = null == param207.data.list ? [] : param207.data.list;
        vm202.messageShowLoad = false;
      });
    },
    deleteRecord: function () {
      var vm209 = this;
      this.$confirm({
        content: vm209.$t("dataModel.deleteConfirm"),
        okText: vm209.$t("displayModel.ConfirmOk"),
        onOk: function () {
          if (vm209.selectDataTableUuid.length != 0) {
            var record211 = {
              uuid: vm209.selectDataTableUuid
            };
            module_8.k(record211).then(function (param213) {
              if (param213.data.code == 0) {
                vm209.$message.success(vm209.$t("dataModel.deleteSuccess"));
                for (var handler214 = function (param219) {
                    vm209.dataSource = vm209.dataSource.filter(function (param221) {
                      return param221.uuid !== vm209.selectDataTableUuid[param219];
                    });
                    vm209.selectedRows = vm209.selectedRows.filter(function (param223) {
                      return param223.uuid !== vm209.selectDataTableUuid[param219];
                    });
                  }, local215 = 0; local215 < vm209.selectDataTableUuid.length; local215++) handler214(local215);
                vm209.selectDataTableUuid = [];
              } else vm209.$message.error(vm209.$t("dataModel.deleteFailed"));
            });
          }
        },
        cancelText: vm209.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/ModbusModel");
    },
    alarmCharge: function (param225) {
      this.alarmStatus = parseInt(param225);
      var vm226 = this;
      this.$nextTick(function () {
        vm226.EditForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param229) {
      this.recordStatus = parseInt(param229);
    },
    chargeDataRecordType: function (param231) {
      this.DataRecordType = parseInt(param231);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-ecd906dc.css"></style>
<style src="@/styles/chunks/chunk-526c571c.css"></style>
