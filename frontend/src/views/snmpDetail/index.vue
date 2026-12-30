<template>
<div class="recovered-conditional-root">
  <template v-if="1==defaultTabKey">
    <a-card>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-form :form="form" @submit="onSubmit">
          <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
          </a-alert>
          <a-form-item :label="$t(&quot;dataModel.modelName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modelName&quot;),whitespace:true}]}]">
            </a-input>
          </a-form-item>
          <a-form-item :label="$t(&quot;dataModel.modelDec&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-textarea autocomplete="autocomplete" v-decorator="[&quot;dec&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modelDec&quot;),whitespace:true}]}]">
            </a-textarea>
          </a-form-item>
          <a-form-item :label="$t(&quot;device.deviceConfigurationModelName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select v-decorator="[&quot;configurationModel&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationModelName&quot;)}]}]" @select="GetDisplayPage">
            </a-select>
          </a-form-item>
          <a-form-item :label="$t(&quot;device.deviceConfigurationPageName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select v-decorator="[&quot;configurationPageUUID&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationPageName&quot;)}]}]">
            </a-select>
          </a-form-item>
          <a-form-item :label="$t(&quot;dataModel.Port&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input autocomplete="autocomplete" v-decorator="[&quot;port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.Port&quot;),whitespace:true,initialValue:162}]}]">
            </a-input>
          </a-form-item>
          <a-form-item :label="$t(&quot;dataModel.gatherNumber&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input autocomplete="autocomplete" v-decorator="[&quot;gatherNumber&quot;,{rules:[{required:true,message:$t(&quot;dataModel.gatherNumber&quot;),whitespace:true}]}]">
            </a-input>
          </a-form-item>
          <a-form-item :label="$t(&quot;dataModel.snmpVersion&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select autocomplete="autocomplete" v-decorator="[&quot;version&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpVersion&quot;),whitespace:true}]}]" @change="handleSelectChange">
              <a-select-option value="1">
                V1</a-select-option>
                <a-select-option value="2">
                  V2</a-select-option>
                  <a-select-option value="3">
                    V3</a-select-option>
                  </a-select>
                </a-form-item>
                <template v-if="3!==version">
                  <div>
                    <a-form-item :label="$t(&quot;dataModel.snmpWriteComm&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input autocomplete="autocomplete" v-decorator="[&quot;writecomm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpWriteComm&quot;),whitespace:true}]}]">
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t(&quot;dataModel.snmpReadComm&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input autocomplete="autocomplete" v-decorator="[&quot;readcomm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpReadComm&quot;),whitespace:true}]}]">
                      </a-input>
                    </a-form-item>
                  </div>
                </template>
                <template v-else>
                </template>
                <template v-if="3===version">
                  <div>
                    <a-form-item :label="$t(&quot;dataModel.snmpUserName&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input-password autocomplete="autocomplete" v-decorator="[&quot;snmpUserName&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpUserName&quot;),whitespace:true}]}]">
                      </a-input-password>
                    </a-form-item>
                    <a-form-item :label="$t(&quot;dataModel.snmpSecurityLevel&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select autocomplete="autocomplete" v-decorator="[&quot;snmpSecurityLevel&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpSecurityLevel&quot;),whitespace:true}]}]">
                        <a-select-option value="1">
                          {{ $t("dataModel.snmpLevelNoAuthNoPrivacy") }}</a-select-option>
                          <a-select-option value="2">
                            {{ $t("dataModel.snmpLevelAuthNoPrivacy") }}</a-select-option>
                            <a-select-option value="3">
                              {{ $t("dataModel.snmpLevelAuthPrivacy") }}</a-select-option>
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;dataModel.snmpAuthAlgorithm&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                            <a-select autocomplete="autocomplete" v-decorator="[&quot;snmpAuthAlgorithm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpAuthAlgorithm&quot;),whitespace:true}]}]">
                              <a-select-option value="1">
                                MD5</a-select-option>
                                <a-select-option value="2">
                                  SHA</a-select-option>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;dataModel.snmpUserPassword&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-input-password autocomplete="autocomplete" v-decorator="[&quot;snmpUserPassword&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpUserPassword&quot;),whitespace:true}]}]">
                                </a-input-password>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;dataModel.snmpPrivacyAlgorithm&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-select autocomplete="autocomplete" v-decorator="[&quot;snmpPrivacyAlgorithm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpPrivacyAlgorithm&quot;),whitespace:true}]}]">
                                  <a-select-option value="1">
                                    DES</a-select-option>
                                    <a-select-option value="2">
                                      AES</a-select-option>
                                      <a-select-option value="3">
                                        AES192</a-select-option>
                                        <a-select-option value="4">
                                          AES256</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                      <a-form-item :label="$t(&quot;dataModel.snmpPrivacyPassword&quot;)" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                        <a-input-password autocomplete="autocomplete" v-decorator="[&quot;snmpPrivacyPassword&quot;,{rules:[{required:true,message:$t(&quot;dataModel.snmpPrivacyPassword&quot;),whitespace:true}]}]">
                                        </a-input-password>
                                      </a-form-item>
                                    </div>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
                                    <a-button type="primary" htmlType="submit">
                                      {{ $t("dataModel.edit") }}</a-button>
                                      <a-button style="margin-left: 8px" @click="(event233) => (onBlackCLK())">
                                        {{ $t("dataModel.back") }}</a-button>
                                      </a-form-item>
                                    </a-form>
                                  </a-spin>
                                </a-card>
                              </template>
                              <template v-else>
                                <template v-if="2==defaultTabKey">
                                  <a-card>
                                    <a-space class="operator">
                                      <a-upload name="file" :multiple="false" :action="importUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="mibImport">
                                        <a-button type="primary">
                                          <a-icon type="upload">
                                          </a-icon>
                                          {{ " "+$t("dataModel.importMib") }}</a-button>
                                        </a-upload>
                                        <a-upload name="file" :multiple="false" :action="importXML" :showUploadList="false" :beforeUpload="beforeUpload" @change="mibImportxml">
                                          <a-button type="primary">
                                            <a-icon type="upload">
                                            </a-icon>
                                            {{ " "+$t("dataModel.importXML") }}</a-button>
                                          </a-upload>
                                          <a-button @click="(event235) => (saveMibData())">
                                            <a-icon type="save">
                                            </a-icon>
                                            {{ " "+$t("dataModel.saveMib") }}</a-button>
                                            <a-button type="danger" :disabled="0==selectDataTableUuid.length" @click="deleteRecord">
                                              <a-icon type="delete">
                                              </a-icon>
                                              {{ " "+$t("dataModel.delete") }}</a-button>
                                              <a-button @click="backToList">
                                                <a-icon type="backward">
                                                </a-icon>
                                                {{ " "+$t("dataModel.modbusModel.Back") }}</a-button>
                                                <a-button type="link">
                                                  <a href="http://www.ismctl.com/ism/templete.zip">
                                                    {{ $t("dataModel.SnmpTempleteFile") }}</a>
                                                  </a-button>
                                                </a-space>
                                                <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                                                  <a-table rowKey="oidPath" :pagination="pagination" :row-selection="rowSelection" :columns="columns" :data-source="dataSource" class="ant-table-tbody">
                                                    <template v-for="(event271, event272) in columns">
                                                      <template>
                                                        <span :key="event272">
                                                          {{ $t(event271.slotName) }}</span>
                                                        </template>
                                                      </template>
                                                      <template #filterDropdown="slotProps">
                                                        <div style="padding: 8px">
                                                          <a-input :placeholder="&quot;Search &quot;.concat(value242.dataIndex)" :value="value239[0]" v-ant-ref="function(event249){return searchInput=event249;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event251) => (value238(event251.target.value?[event251.target.value]:[]))" @pressEnter="() => (handleSearch(value239,value240,dataIndex))">
                                                          </a-input>
                                                          <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value239,value240,dataIndex))">
                                                            {{ " "+$t("readData.Search")+" " }}</a-button>
                                                            <a-button size="small" style="width: 90px" @click="() => (handleReset(value241))">
                                                              {{ " "+$t("readData.Reset")+" " }}</a-button>
                                                            </div>
                                                          </template>
                                                          <template #filterIcon="slotProps">
                                                            <a-icon :style="{color:slotProps?&quot;#108ee9&quot;:void 0}" type="search">
                                                            </a-icon>
                                                          </template>
                                                          <template #customRender="slotProps">
                                                            <template v-if="searchText&&searchedColumn===slotMeta.dataIndex">
                                                              <span>
                                                                <template v-for="(event263, event264) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                                                                  <template v-if="event263.toLowerCase()===searchText.toLowerCase()">
                                                                    <mark :key="event264" class="highlight">
                                                                      {{ event263 }}</mark>
                                                                    </template>
                                                                    <template v-else>
                                                                      {{ event263 }}</template>
                                                                    </template>
                                                                  </span>
                                                                </template>
                                                                <template v-else>
                                                                  {{ " "+slotProps+" " }}</template>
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
                                                                <a-drawer :title="$t(&quot;dataModel.EditDataModel&quot;)" width="720" :visible="editVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                                                                  <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                                                                    <a-form :form="EditForm" layout="vertical">
                                                                      <a-row gutter="16">
                                                                        <a-col span="12">
                                                                          <a-form-item :label="$t(&quot;dataModel.editData.dataName&quot;)">
                                                                            <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataName&quot;)}]}]">
                                                                            </a-input>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                        <a-col span="12">
                                                                          <a-form-item :label="$t(&quot;dataModel.editData.OID&quot;)">
                                                                            <a-input v-decorator="[&quot;oid&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.OID&quot;)}]}]">
                                                                            </a-input>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                      </a-row>
                                                                      <a-row gutter="16">
                                                                        <a-col span="12">
                                                                          <a-form-item :label="$t(&quot;dataModel.editData.dataType&quot;)">
                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;dataType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataType&quot;)}]}]">
                                                                              <a-select-option value="Integer">
                                                                                Integer</a-select-option>
                                                                                <a-select-option value="OctetString">
                                                                                  OctetString</a-select-option>
                                                                                  <a-select-option value="OID">
                                                                                    OID</a-select-option>
                                                                                    <a-select-option value="Gauge">
                                                                                      Gauge</a-select-option>
                                                                                      <a-select-option value="Counter32">
                                                                                        Counter32</a-select-option>
                                                                                        <a-select-option value="IpAddress">
                                                                                          IpAddress</a-select-option>
                                                                                          <a-select-option value="TimeTicks">
                                                                                            TimeTicks</a-select-option>
                                                                                            <a-select-option value="Counter64">
                                                                                              Counter64</a-select-option>
                                                                                              <a-select-option value="UnsignedInteger">
                                                                                                UnsignedInteger</a-select-option>
                                                                                              </a-select>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;dataModel.editData.dataAuth&quot;)">
                                                                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAuth&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataAuth&quot;)}]}]">
                                                                                                <a-select-option value="ReadOnly">
                                                                                                  ReadOnly</a-select-option>
                                                                                                  <a-select-option value="ReadWrite">
                                                                                                    ReadWrite</a-select-option>
                                                                                                    <a-select-option value="ReadCreate">
                                                                                                      ReadCreate</a-select-option>
                                                                                                      <a-select-option value="AccessibleForNotify">
                                                                                                        AccessibleForNotify</a-select-option>
                                                                                                        <a-select-option value="NotAccessible">
                                                                                                          NotAccessible</a-select-option>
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
                                                                                                                              </a-form>
                                                                                                                            </a-spin>
                                                                                                                            <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                                                                                                              <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event275) => (save())">
                                                                                                                                {{ " "+$t("device.EditButton")+" " }}</a-button>
                                                                                                                                <a-button @click="onClose">
                                                                                                                                  {{ " "+$t("device.CancelButton")+" " }}</a-button>
                                                                                                                                </div>
                                                                                                                              </a-drawer>
                                                                                                                            </a-spin>
                                                                                                                          </a-card>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                      </template>
                                                                                                                    </div>
</template>

<script>import * as module_4 from "@/utils/modules/2909.js";
import * as module_5 from "@/constants/modules/5530.js";
import * as module_6 from "@/api/services/52ae.js";
import * as module_7 from "@/constants/routes.js";
import * as module_8 from "@/utils/modules/9612.js";
import * as module_9 from "@/constants/modules/456a.js";
import * as module_12 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_6d84 from "@/constants/modules/6d84.js";
var list10 = [];
export default {
  name: "SnmpModelImport",
  data: function () {
    var vm27 = this;
    return this.cacheData = list10.map(function (param29) {
      return module_5.a({}, param29);
    }), {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
      configurationModel: [],
      displayPageList: [],
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      alarmStatus: 0,
      recordStatus: 0,
      selectDataTableUuid: [],
      rowSelection: {
        onSelect: this.onDataTableSelect,
        onSelectAll: this.onDataTableSelectAll
      },
      editVisible: false,
      error: "",
      editingKey: "",
      importUrl: module_7.IMPORTMIB,
      importXML: module_7.IMPORTMIBXML,
      defaultTabKey: 1,
      messageShowLoad: false,
      EditForm: this.$form.createForm(this),
      form: this.$form.createForm(this),
      version: 1,
      columns: [{
        slotName: this.$t("dataModel.oidName"),
        scopedSlots: {
          filterDropdown: "filterDropdown",
          filterIcon: "filterIcon",
          customRender: "oidName",
          title: this.$t("dataModel.oidName")
        },
        width: "20%",
        dataIndex: "oidName",
        onFilter: function (param31, param32) {
          return param32.oidName.toString().toLowerCase().includes(param31.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param35) {
          param35 && setTimeout(function () {
            vm27.searchInput.focus();
          }, 0);
        }
      }, {
        slotName: this.$t("dataModel.oidPath"),
        scopedSlots: {
          customRender: "oidPath",
          title: this.$t("dataModel.oidPath")
        },
        width: "25%",
        dataIndex: "oidPath"
      }, {
        slotName: this.$t("dataModel.oidType"),
        scopedSlots: {
          customRender: "oidType",
          title: this.$t("dataModel.oidType")
        },
        width: "10%",
        dataIndex: "oidType"
      }, {
        slotName: this.$t("dataModel.oidAuth"),
        scopedSlots: {
          customRender: "oidAuth",
          title: this.$t("dataModel.oidAuth")
        },
        width: "10%",
        dataIndex: "oidAuth"
      }, {
        slotName: this.$t("dataModel.DataUnit"),
        scopedSlots: {
          customRender: "dataUnit",
          title: this.$t("dataModel.DataUnit")
        },
        width: "10%",
        dataIndex: "dataUnit"
      }, {
        title: this.$t("dataModel.modelTableOpt"),
        width: "15%",
        scopedSlots: {
          customRender: "action"
        }
      }],
      dataSource: list10,
      selectedRows: [],
      value: 1
    };
  },
  activated: function () {
    this._hasBeenActivated && this.refreshRouteData();
    this._hasBeenActivated = true;
  },
  mounted: function () {
    this.getConfigurationModel();
    this.refreshRouteData();
  },
  computed: {
    desc: function () {
      return this.$t("pageDesc");
    }
  },
  authorize: {
    deleteRecord: "delete",
    DelMibs: "delete"
  },
  methods: {
    refreshRouteData: function () {
      this.defaultTabKey = this.$route.params.tab;
      this.defaultTabKey == 1 ? this.getSingleModelDetail() : this.getAllMibs();
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var vm37 = this;
      module_9.p({
        DisplayType: 1
      }).then(function (param39) {
        var record40 = {};
        if (null != param39.data.list) {
          for (var local41 = 0; local41 < param39.data.list.length; local41++) {
            record40.name = param39.data.list[local41].name;
            record40.description = param39.data.list[local41].description;
            record40.uuid = param39.data.list[local41].displayUid;
            vm37.configurationModel.push(record40);
            record40 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param45) {
      var record46 = {
          muid: param45
        },
        vm47 = this;
      module_9.q(record46).then(function (param51) {
        if (vm47.displayPageList = [], param51.data.code == 0) {
          var local52 = param51.data.layer;
          if (local52.length > 0) for (var local53 = 0; local53 < local52.length; local53++) {
            var record54 = {};
            record54.label = local52[local53].PageName;
            record54.value = local52[local53].PageId;
            record54.pageType = local52[local53].PageType;
            record54.pageModelUuid = local52[local53].modelId;
            vm47.displayPageList.push(record54);
          }
        }
      });
    },
    handleSearch: function (param59, param60, param61) {
      param60();
      this.searchText = param59[0];
      this.searchedColumn = param61;
    },
    handleReset: function (param65) {
      param65();
      this.searchText = "";
    },
    findDataTableSelectIndex: function (param67) {
      for (var local68 = 0; local68 < this.selectDataTableUuid.length; local68++) if (this.selectDataTableUuid[local68] == param67) return local68;
      return -1;
    },
    onDataTableSelect: function (param71, param72, param73) {
      if (param72) this.selectDataTableUuid.push(param71.uuid);else {
        var local74 = this.findDataTableSelectIndex(param71.uuid);
        -1 != local74 && this.selectDataTableUuid.splice(local74, 1);
      }
    },
    onDataTableSelectAll: function (param79, param80, param81) {
      if (param79) for (var local82 = 0; local82 < param80.length; local82++) {
        -1 == this.findDataTableSelectIndex(param80[local82].uuid) && this.selectDataTableUuid.push(param80[local82].uuid);
      } else for (var local83 = 0; local83 < param81.length; local83++) {
        var local84 = this.findDataTableSelectIndex(param81[local83].uuid);
        -1 != local84 && this.selectDataTableUuid.splice(local84, 1);
      }
    },
    onClose: function () {
      this.editVisible = false;
      this.messageShowLoad = false;
    },
    getAllMibs: function () {
      var record91 = {
        muid: this.$route.params.uid,
        type: 1
      };
      this.dataSource = [];
      var vm92 = this;
      this.messageShowLoad = true;
      module_6.i(record91).then(function (param95) {
        if (vm92.messageShowLoad = false, param95.data.mibs.length > 0) {
          for (var record96 = {}, local97 = 0; local97 < param95.data.mibs.length; local97++) {
            record96.key = local97.toString();
            record96.oidName = param95.data.mibs[local97].name;
            record96.oidPath = param95.data.mibs[local97].oid;
            record96.oidType = param95.data.mibs[local97].type;
            record96.oidAuth = param95.data.mibs[local97].auth;
            record96.uuid = param95.data.mibs[local97].uuid;
            record96.dataUnit = param95.data.mibs[local97].unit;
            record96.alarm = parseInt(param95.data.mibs[local97].alarm);
            record96.alarmLevel = param95.data.mibs[local97].alarmLevel;
            record96.AlarmMessage = param95.data.mibs[local97].AlarmMessage;
            record96.AlarmClearMessage = param95.data.mibs[local97].AlarmClearMessage;
            record96.conversionExpression = param95.data.mibs[local97].conversionExpression;
            record96.record = parseInt(param95.data.mibs[local97].record);
            record96.RecordType = parseInt(param95.data.mibs[local97].RecordType);
            record96.RecordDataCharge = param95.data.mibs[local97].RecordDataCharge.toString();
            record96.recordInterval = parseInt(param95.data.mibs[local97].recordInterval.toString());
            vm92.dataSource.push(record96);
            record96 = {};
          }
          vm92.cacheData = vm92.dataSource.map(function (param101) {
            return module_5.a({}, param101);
          });
        }
      });
    },
    handleChange: function (param103, param104, param105) {
      var local106 = module_4.a(this.dataSource),
        local107 = local106.filter(function (param113) {
          return param104 === param113.key;
        })[0];
      local107 && (local107[param105] = param103, this.dataSource = local106);
    },
    selectChange: function (param115, param116, param117) {
      var local118 = module_4.a(this.dataSource),
        local119 = local118.filter(function (param125) {
          return param116 === param125.key;
        })[0];
      local119 && (local119[param117] = param115, this.dataSource = local118);
    },
    edit: function (param127) {
      var vm128 = this;
      this.messageShowLoad = true;
      this.editingKey = param127.uuid;
      this.alarmStatus = parseInt(param127.alarm);
      this.recordStatus = parseInt(param127.record);
      this.ShowRegisterLoading = true;
      this.DataRecordType = param127.RecordType ? param127.RecordType : 0;
      param127.recordInterval == 0 && (param127.recordInterval = 1);
      setTimeout(function () {
        vm128.EditForm.setFieldsValue({
          name: param127.oidName,
          oid: param127.oidPath,
          dataType: param127.oidType,
          dataAuth: param127.oidAuth,
          dataUnit: param127.dataUnit,
          ConversionExpression: param127.conversionExpression
        });
        param127.alarm == 1 ? vm128.EditForm.setFieldsValue({
          dataAlarm: param127.alarm.toString(),
          AlarmLevel: void 0 !== param127.alarmLevel ? param127.alarmLevel.toString() : "",
          dataRecord: void 0 !== param127.record ? param127.record.toString() : "0",
          AlarmMessage: void 0 !== param127.AlarmMessage ? param127.AlarmMessage : "",
          AlarmClearMessage: void 0 !== param127.AlarmClearMessage ? param127.AlarmClearMessage : ""
        }) : param127.record == 1 ? vm128.EditForm.setFieldsValue({
          dataAlarm: void 0 !== param127.alarm ? param127.alarm.toString() : "0",
          dataRecord: param127.record.toString(),
          dataRecordType: void 0 !== param127.RecordType ? param127.RecordType.toString() : "",
          dataRecordChargeValue: void 0 !== param127.RecordDataCharge ? param127.RecordDataCharge.toString() : "",
          dataRecordTime: void 0 !== param127.recordInterval ? param127.recordInterval.toString() : ""
        }) : vm128.EditForm.setFieldsValue({
          dataRecord: param127.record ? param127.record.toString() : "0",
          dataAlarm: param127.alarm ? param127.alarm.toString() : "0"
        });
        vm128.messageShowLoad = false;
        vm128.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm131 = this;
      this.EditForm.validateFields(function (param133) {
        if (!param133) {
          vm131.messageShowLoad = true;
          var record134 = {
              muid: vm131.$route.params.uid,
              uuid: vm131.editingKey,
              editData: {
                name: vm131.EditForm.getFieldValue("name"),
                oid: vm131.EditForm.getFieldValue("oid"),
                auth: vm131.EditForm.getFieldValue("dataAuth"),
                type: vm131.EditForm.getFieldValue("dataType"),
                unit: vm131.EditForm.getFieldValue("dataUnit"),
                alarm: parseInt(vm131.EditForm.getFieldValue("dataAlarm")),
                alarmLevel: parseInt(vm131.EditForm.getFieldValue("AlarmLevel")),
                AlarmMessage: vm131.EditForm.getFieldValue("AlarmMessage"),
                AlarmClearMessage: vm131.EditForm.getFieldValue("AlarmClearMessage"),
                conversionExpression: vm131.EditForm.getFieldValue("ConversionExpression"),
                record: vm131.EditForm.getFieldValue("dataRecord") ? parseInt(vm131.EditForm.getFieldValue("dataRecord")) : 0,
                RecordType: vm131.EditForm.getFieldValue("dataRecordType") ? parseInt(vm131.EditForm.getFieldValue("dataRecordType")) : 0,
                recordInterval: vm131.EditForm.getFieldValue("dataRecordTime") ? parseInt(vm131.EditForm.getFieldValue("dataRecordTime")) : 0,
                RecordDataCharge: vm131.EditForm.getFieldValue("dataRecordChargeValue") ? vm131.EditForm.getFieldValue("dataRecordChargeValue").toString() : ""
              }
            },
            local135 = vm131;
          module_6.d(record134).then(function (param139) {
            if (param139.data.code == 0) {
              var local140 = module_4.a(local135.dataSource),
                local141 = local140.filter(function (param145) {
                  return local135.editingKey === param145.uuid;
                })[0];
              local141 && (local141.oidName = local135.EditForm.getFieldValue("name"), local141.oidPath = local135.EditForm.getFieldValue("oid"), local141.oidAuth = local135.EditForm.getFieldValue("dataAuth"), local141.oidType = local135.EditForm.getFieldValue("dataType"), local141.dataUnit = local135.EditForm.getFieldValue("dataUnit"), local141.alarm = parseInt(local135.EditForm.getFieldValue("dataAlarm")), local141.conversionExpression = local135.EditForm.getFieldValue("ConversionExpression"), local141.alarmLevel = parseInt(local135.EditForm.getFieldValue("AlarmLevel")), local141.AlarmMessage = local135.EditForm.getFieldValue("AlarmMessage"), local141.AlarmClearMessage = local135.EditForm.getFieldValue("AlarmClearMessage"), local141.record = parseInt(local135.EditForm.getFieldValue("dataRecord")), local141.recordInterval = parseInt(local135.EditForm.getFieldValue("dataRecordTime")), local141.RecordType = parseInt(local135.EditForm.getFieldValue("dataRecordType")), local141.RecordDataCharge = local135.EditForm.getFieldValue("dataRecordChargeValue") ? local135.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", local135.dataSource = local140);
              local135.$message.success(local135.$t("dataModel.saveSuccess"));
              local135.editVisible = false;
            } else local135.$message.error(local135.$t("dataModel.saveFailed"));
            local135.messageShowLoad = false;
          }).finally(function () {
            local135.messageShowLoad = false;
          });
        }
      });
    },
    saveMibData: function () {
      var list147 = [];
      this.messageShowLoad = true;
      for (var local148 = 0; local148 < this.dataSource.length; local148++) {
        var record149 = {};
        record149.muid = this.$route.params.uid;
        record149.name = this.dataSource[local148].oidName;
        record149.oid = this.dataSource[local148].oidPath;
        "" == this.dataSource[local148].uuid || void 0 === this.dataSource[local148].uuid ? record149.uuid = module_8.a.v1() : record149.uuid = this.dataSource[local148].uuid;
        record149.auth = this.dataSource[local148].oidAuth;
        record149.type = this.dataSource[local148].oidType;
        record149.conversionExpression = void 0 !== this.dataSource[local148].conversionExpression ? this.dataSource[local148].conversionExpression : "";
        record149.alarmLevel = void 0 !== this.dataSource[local148].alarmLevel ? this.dataSource[local148].alarmLevel : 0;
        record149.AlarmClearMessage = void 0 !== this.dataSource[local148].AlarmClearMessage ? this.dataSource[local148].AlarmClearMessage : "";
        record149.AlarmMessage = void 0 !== this.dataSource[local148].AlarmMessage ? this.dataSource[local148].AlarmMessage : "";
        record149.alarm = void 0 !== this.dataSource[local148].alarm ? parseInt(this.dataSource[local148].alarm) : 0;
        record149.record = void 0 !== this.dataSource[local148].record ? parseInt(this.dataSource[local148].record) : 0;
        record149.recordInterval = void 0 !== this.dataSource[local148].recordInterval ? parseInt(this.dataSource[local148].recordInterval) : 0;
        record149.RecordType = void 0 !== this.dataSource[local148].RecordType ? this.dataSource[local148].RecordType : 0;
        record149.RecordDataCharge = void 0 !== this.dataSource[local148].RecordDataCharge ? this.dataSource[local148].RecordDataCharge : "";
        list147.push(record149);
        record149 = {};
      }
      var vm150 = this;
      module_6.k(list147).then(function (param155) {
        param155.data.code == 0 ? (vm150.$message.success(vm150.$t("dataModel.saveSuccess")), vm150.getAllMibs()) : vm150.$message.error(vm150.$t("dataModel.saveFailed"));
        vm150.messageShowLoad = false;
      }).catch(function () {
        vm150.messageShowLoad = false;
        vm150.$message.error(vm150.$t("loginPage.serverError"), 3);
      });
    },
    mibImport: function (param157) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param157.file.status) {
        var local158 = param157.file.response;
        if (this.$message.destroy(), local158.Code == 0) {
          var record159 = {};
          if (null != local158.Nodes) {
            this.$message.success("".concat(param157.file.name, " ") + this.$t("dataModel.parseSuccess"));
            for (var local160 = 0; local160 < local158.Nodes.length; local160++) "Unknown" != local158.Nodes[local160].Access && null != local158.Nodes[local160].Oid && (record159.key = local160.toString(), record159.oidName = local158.Nodes[local160].Name, record159.oidPath = local158.Nodes[local160].Oid.join(".") + ".0", null == local158.Nodes[local160].Type ? record159.oidType = local158.Nodes[local160].Decl : record159.oidType = local158.Nodes[local160].Type.BaseType, record159.oidAuth = local158.Nodes[local160].Access, record159.uuid = "", record159.dataAlarm = 0, record159.dataRecord = 0, record159.dataRecordTime = 0, this.dataSource.push(record159), record159 = {});
            this.cacheData = this.dataSource.map(function (param165) {
              return module_5.a({}, param165);
            });
          } else this.$message.error("".concat(param157.file.name, " ") + this.$t("dataModel.parseFailed"));
        } else this.$message.error("".concat(param157.file.name, " ") + this.$t("dataModel.parseFailed"));
      }
      this.messageShowLoad = false;
    },
    mibImportxml: function (param167) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param167.file.status) {
        var local168 = param167.file.response;
        if (this.$message.destroy(), local168.Code == 0) {
          var record169 = {};
          try {
            if (null != local168.Nodes && null != local168.Nodes.Instances) {
              this.$message.success("".concat(param167.file.name, " ") + this.$t("dataModel.parseSuccess"));
              for (var local170 = 0; local170 < local168.Nodes.Instances.Instance.length; local170++) {
                record169.key = local170.toString();
                record169.oidName = local168.Nodes.Instances.Instance[local170].Name;
                record169.oidPath = local168.Nodes.Instances.Instance[local170].Oid;
                "." == record169.oidPath.substr(0, 1) && (record169.oidPath = record169.oidPath.slice(1));
                record169.oidType = local168.Nodes.Instances.Instance[local170].ValueType;
                record169.oidAuth = "ReadWrite";
                record169.uuid = "";
                record169.dataAlarm = 0;
                record169.dataRecord = 0;
                record169.dataRecordTime = 0;
                this.dataSource.push(record169);
                record169 = {};
              }
              this.cacheData = this.dataSource.map(function (param175) {
                return module_5.a({}, param175);
              });
            } else this.$message.error("".concat(param167.file.name, " ") + this.$t("dataModel.parseFailed"));
          } catch (local177) {
            this.$message.error("".concat(param167.file.name, " ") + this.$t("dataModel.parseFailed"));
          }
        } else this.$message.error("".concat(param167.file.name, " ") + this.$t("dataModel.parseFailed"));
      }
      this.messageShowLoad = false;
    },
    getSingleModelDetail: function () {
      var vm179 = this,
        record180 = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      module_6.c(record180).then(function (param183) {
        vm179.version = param183.data.data.version;
        vm179.GetDisplayPage(param183.data.data.configUid);
        vm179.$nextTick(function () {
          vm179.messageShowLoad = false;
          vm179.form.setFieldsValue({
            name: param183.data.data.name,
            dec: param183.data.data.dec,
            configurationModel: param183.data.data.configUid,
            configurationPageUUID: param183.data.data.PageUUID,
            port: param183.data.data.port.toString(),
            version: param183.data.data.version.toString(),
            gatherNumber: param183.data.data.gatherNumber.toString()
          });
          vm179.version != 3 ? vm179.form.setFieldsValue({
            writecomm: param183.data.data.writecomm,
            readcomm: param183.data.data.readcomm
          }) : vm179.form.setFieldsValue({
            snmpUserName: param183.data.data.snmpUserName,
            snmpSecurityLevel: param183.data.data.snmpSecurityLevel.toString(),
            snmpAuthAlgorithm: param183.data.data.snmpAuthAlgorithm.toString(),
            snmpUserPassword: param183.data.data.snmpUserPassword,
            snmpPrivacyAlgorithm: param183.data.data.snmpPrivacyAlgorithm.toString(),
            snmpPrivacyPassword: param183.data.data.snmpPrivacyPassword
          });
        }, 500);
      });
    },
    onSubmit: function (param185) {
      var vm186 = this;
      param185.preventDefault();
      this.form.validateFields(function (param189) {
        if (!param189) {
          vm186.logging = true;
          vm186.messageShowLoad = true;
          var record190 = {
            uuid: vm186.$route.params.uid,
            data: {
              name: vm186.form.getFieldValue("name"),
              dec: vm186.form.getFieldValue("dec"),
              configUid: vm186.form.getFieldValue("configurationModel"),
              PageUUID: vm186.form.getFieldValue("configurationPageUUID"),
              port: parseInt(vm186.form.getFieldValue("port")),
              version: parseInt(vm186.form.getFieldValue("version")),
              writecomm: vm186.form.getFieldValue("writecomm"),
              readcomm: vm186.form.getFieldValue("readcomm"),
              gatherNumber: parseInt(vm186.form.getFieldValue("gatherNumber")),
              snmpUserName: vm186.form.getFieldValue("snmpUserName"),
              snmpSecurityLevel: parseInt(vm186.form.getFieldValue("snmpSecurityLevel")),
              snmpAuthAlgorithm: parseInt(vm186.form.getFieldValue("snmpAuthAlgorithm")),
              snmpUserPassword: vm186.form.getFieldValue("snmpUserPassword"),
              snmpPrivacyAlgorithm: parseInt(vm186.form.getFieldValue("snmpPrivacyAlgorithm")),
              snmpPrivacyPassword: vm186.form.getFieldValue("snmpPrivacyPassword")
            }
          };
          module_6.h(record190).then(vm186.afterLogin);
        }
      });
    },
    afterLogin: function (param193) {
      this.logging = false;
      param193.data.code == 200 ? this.$message.success(this.$t("dataModel.editSuccess"), 3) : this.$message.error(this.$t("dataModel.editFailed"), 3);
      this.messageShowLoad = false;
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SnmpModel");
    },
    handleSelectChange: function (param195) {
      this.version = parseInt(param195);
    },
    deleteRecord: function () {
      var vm197 = this;
      this.$confirm({
        content: vm197.$t("dataModel.deleteConfirm"),
        okText: vm197.$t("displayModel.ConfirmOk"),
        onOk: function () {
          if (vm197.selectDataTableUuid.length != 0) {
            vm197.messageShowLoad = true;
            var record199 = {
              muid: vm197.$route.params.uid,
              uuid: vm197.selectDataTableUuid
            };
            module_6.g(record199).then(function (param201) {
              if (param201.data.code == 0) {
                vm197.$message.success(vm197.$t("dataModel.deleteSuccess"));
                for (var handler202 = function (param207) {
                    vm197.dataSource = vm197.dataSource.filter(function (param209) {
                      return param209.uuid !== vm197.selectDataTableUuid[param207];
                    });
                    vm197.selectedRows = vm197.selectedRows.filter(function (param211) {
                      return param211.uuid !== vm197.selectDataTableUuid[param207];
                    });
                  }, local203 = 0; local203 < vm197.selectDataTableUuid.length; local203++) handler202(local203);
                vm197.selectDataTableUuid = [];
              } else vm197.$message.error(vm197.$t("dataModel.deleteFailed"));
              vm197.messageShowLoad = false;
            });
          }
        },
        cancelText: vm197.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    alarmCharge: function (param213) {
      this.alarmStatus = parseInt(param213);
      var vm214 = this;
      this.$nextTick(function () {
        vm214.EditForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param217) {
      this.recordStatus = parseInt(param217);
    },
    backToList: function () {
      this.$router.push("/DeviceModel/SnmpModel");
    },
    chargeDataRecordType: function (param219) {
      this.DataRecordType = parseInt(param219);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-6cefdac7.css"></style>
