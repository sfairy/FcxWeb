<template>
<div class="recovered-conditional-root">
  <template v-if="1==defaultTabKey">
    <a-card>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-form :form="form" @submit="onSubmit">
          <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
          </a-alert>
          <a-form-item :label="$t('dataModel.modelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,message:$t('dataModel.modelName'),whitespace:true}]}]">
            </a-input>
          </a-form-item>
          <a-form-item :label="$t('dataModel.modelDec')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-textarea autocomplete="autocomplete" v-decorator="['dec',{rules:[{required:true,message:$t('dataModel.modelDec'),whitespace:true}]}]">
            </a-textarea>
          </a-form-item>
          <a-form-item :label="$t('device.deviceConfigurationModelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select v-decorator="['configurationModel',{rules:[{required:false,message:$t('device.deviceConfigurationModelName')}]}]" @select="GetDisplayPage">
            </a-select>
          </a-form-item>
          <a-form-item :label="$t('device.deviceConfigurationPageName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
            </a-select>
          </a-form-item>
          <a-form-item :label="$t('dataModel.Port')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input autocomplete="autocomplete" v-decorator="['port',{rules:[{required:true,message:$t('dataModel.Port'),whitespace:true,initialValue:162}]}]">
            </a-input>
          </a-form-item>
          <a-form-item :label="$t('dataModel.gatherNumber')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input autocomplete="autocomplete" v-decorator="['gatherNumber',{rules:[{required:true,message:$t('dataModel.gatherNumber'),whitespace:true}]}]">
            </a-input>
          </a-form-item>
          <a-form-item :label="$t('dataModel.snmpVersion')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select autocomplete="autocomplete" v-decorator="['version',{rules:[{required:true,message:$t('dataModel.snmpVersion'),whitespace:true}]}]" @change="handleSelectChange">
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
                    <a-form-item :label="$t('dataModel.snmpWriteComm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input autocomplete="autocomplete" v-decorator="['writecomm',{rules:[{required:true,message:$t('dataModel.snmpWriteComm'),whitespace:true}]}]">
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.snmpReadComm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input autocomplete="autocomplete" v-decorator="['readcomm',{rules:[{required:true,message:$t('dataModel.snmpReadComm'),whitespace:true}]}]">
                      </a-input>
                    </a-form-item>
                  </div>
                </template>
                <template v-else>
                </template>
                <template v-if="3===version">
                  <div>
                    <a-form-item :label="$t('dataModel.snmpUserName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input-password autocomplete="autocomplete" v-decorator="['snmpUserName',{rules:[{required:true,message:$t('dataModel.snmpUserName'),whitespace:true}]}]">
                      </a-input-password>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.snmpSecurityLevel')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select autocomplete="autocomplete" v-decorator="['snmpSecurityLevel',{rules:[{required:true,message:$t('dataModel.snmpSecurityLevel'),whitespace:true}]}]">
                        <a-select-option value="1">
                          {{ $t("dataModel.snmpLevelNoAuthNoPrivacy") }}</a-select-option>
                          <a-select-option value="2">
                            {{ $t("dataModel.snmpLevelAuthNoPrivacy") }}</a-select-option>
                            <a-select-option value="3">
                              {{ $t("dataModel.snmpLevelAuthPrivacy") }}</a-select-option>
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t('dataModel.snmpAuthAlgorithm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                            <a-select autocomplete="autocomplete" v-decorator="['snmpAuthAlgorithm',{rules:[{required:true,message:$t('dataModel.snmpAuthAlgorithm'),whitespace:true}]}]">
                              <a-select-option value="1">
                                MD5</a-select-option>
                                <a-select-option value="2">
                                  SHA</a-select-option>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t('dataModel.snmpUserPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-input-password autocomplete="autocomplete" v-decorator="['snmpUserPassword',{rules:[{required:true,message:$t('dataModel.snmpUserPassword'),whitespace:true}]}]">
                                </a-input-password>
                              </a-form-item>
                              <a-form-item :label="$t('dataModel.snmpPrivacyAlgorithm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-select autocomplete="autocomplete" v-decorator="['snmpPrivacyAlgorithm',{rules:[{required:true,message:$t('dataModel.snmpPrivacyAlgorithm'),whitespace:true}]}]">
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
                                      <a-form-item :label="$t('dataModel.snmpPrivacyPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                        <a-input-password autocomplete="autocomplete" v-decorator="['snmpPrivacyPassword',{rules:[{required:true,message:$t('dataModel.snmpPrivacyPassword'),whitespace:true}]}]">
                                        </a-input-password>
                                      </a-form-item>
                                    </div>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
                                    <a-button type="primary" htmlType="submit">
                                      {{ $t("dataModel.edit") }}</a-button>
                                      <a-button style="margin-left: 8px" @click="(clickEvent) => (onBlackCLK())">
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
                                          <a-button @click="(clickEvent2) => (saveMibData())">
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
                                                    <template v-for="(vforEvent, vforEvent2) in columns">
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
                                                          <template #customRender="slotScope">
                                                            <template v-if="searchText&&searchedColumn==='oidName'">
                                                              <span>
                                                                <template v-for="(vforEvent3, vforEvent4) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                                                                  <template v-if="vforEvent3.toLowerCase()===searchText.toLowerCase()">
                                                                    <mark :key="vforEvent4" class="highlight">
                                                                      {{ vforEvent3 }}</mark>
                                                                    </template>
                                                                    <template v-else>
                                                                      {{ vforEvent3 }}</template>
                                                                    </template>
                                                                  </span>
                                                                </template>
                                                                <template v-else>
                                                                  {{ " "+slotScope+" " }}</template>
                                                                </template>
                                                                <template #action="slotScope">
                                                                  <div class="editable-row-operations">
                                                                    <span>
                                                                      <a @click="() => (edit(slotData))">
                                                                        <a-icon type="edit">
                                                                        </a-icon>
                                                                        {{ " "+$t("dataModel.edit") }}</a>
                                                                      </span>
                                                                    </div>
                                                                  </template>
                                                                </a-table>
                                                                <a-drawer :title="$t('dataModel.EditDataModel')" width="720" :visible="editVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                                                  <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                                                                    <a-form :form="EditForm" layout="vertical">
                                                                      <a-row gutter="16">
                                                                        <a-col span="12">
                                                                          <a-form-item :label="$t('dataModel.editData.dataName')">
                                                                            <a-input v-decorator="['name',{rules:[{required:true,message:$t('dataModel.editData.dataName')}]}]">
                                                                            </a-input>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                        <a-col span="12">
                                                                          <a-form-item :label="$t('dataModel.editData.OID')">
                                                                            <a-input v-decorator="['oid',{rules:[{required:true,message:$t('dataModel.editData.OID')}]}]">
                                                                            </a-input>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                      </a-row>
                                                                      <a-row gutter="16">
                                                                        <a-col span="12">
                                                                          <a-form-item :label="$t('dataModel.editData.dataType')">
                                                                            <a-select autocomplete="autocomplete" v-decorator="['dataType',{rules:[{required:true,message:$t('dataModel.editData.dataType')}]}]">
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
                                                                                            <a-form-item :label="$t('dataModel.editData.dataAuth')">
                                                                                              <a-select autocomplete="autocomplete" v-decorator="['dataAuth',{rules:[{required:true,message:$t('dataModel.editData.dataAuth')}]}]">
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
                                                                                                                              </a-form>
                                                                                                                            </a-spin>
                                                                                                                            <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                                                                                              <a-button :style="{marginRight:'8px'}" type="primary" @click="(clickEvent3) => (save())">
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

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as snmpApi from "@/api/services/snmpApi.js";
import * as routes from "@/constants/routes.js";
import * as uuidGenerator from "@/utils/modules/uuidGenerator.js";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var itemList = [];
export default {
  name: "SnmpModelImport",
  data: function () {
    var componentInstance = this;
    return this.cacheData = itemList.map(function (item) {
      return extendsHelper({}, item);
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
      importUrl: routes.IMPORTMIB,
      importXML: routes.IMPORTMIBXML,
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
        onFilter: function (toLowerCaseValue, oidNameValue) {
          return oidNameValue.oidName.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (itemValue) {
          itemValue && setTimeout(function () {
            componentInstance.searchInput.focus();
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
      dataSource: itemList,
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
      var componentInstance2 = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (response2) {
        var resultRecord = {};
        if (null != response2.data.list) {
          for (var numericValue = 0; numericValue < response2.data.list.length; numericValue++) {
            resultRecord.name = response2.data.list[numericValue].name;
            resultRecord.description = response2.data.list[numericValue].description;
            resultRecord.uuid = response2.data.list[numericValue].displayUid;
            componentInstance2.configurationModel.push(resultRecord);
            resultRecord = {};
          }
        }
      });
    },
    GetDisplayPage: function (currentValue) {
      var muidRecord = {
          muid: currentValue
        },
        componentInstance3 = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response3) {
        if (componentInstance3.displayPageList = [], response3.data.code == 0) {
          var layerValue = response3.data.layer;
          if (layerValue.length > 0) for (var numericValue2 = 0; numericValue2 < layerValue.length; numericValue2++) {
            var resultRecord2 = {};
            resultRecord2.label = layerValue[numericValue2].PageName;
            resultRecord2.value = layerValue[numericValue2].PageId;
            resultRecord2.pageType = layerValue[numericValue2].PageType;
            resultRecord2.pageModelUuid = layerValue[numericValue2].modelId;
            componentInstance3.displayPageList.push(resultRecord2);
          }
        }
      });
    },
    handleSearch: function (fieldValue, entryValue, dataValue) {
      entryValue();
      this.searchText = fieldValue[0];
      this.searchedColumn = dataValue;
    },
    handleReset: function (optionValue) {
      optionValue();
      this.searchText = "";
    },
    findDataTableSelectIndex: function (inputValue) {
      for (var numericValue3 = 0; numericValue3 < this.selectDataTableUuid.length; numericValue3++) if (this.selectDataTableUuid[numericValue3] == inputValue) return numericValue3;
      return -1;
    },
    onDataTableSelect: function (recordData, resultValue, selectedValue) {
      if (resultValue) this.selectDataTableUuid.push(recordData.uuid);else {
        var findDataTableSelectIndexValue = this.findDataTableSelectIndex(recordData.uuid);
        -1 != findDataTableSelectIndexValue && this.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
      }
    },
    onDataTableSelectAll: function (cellValue, lengthValue, lengthValue2) {
      if (cellValue) for (var numericValue4 = 0; numericValue4 < lengthValue.length; numericValue4++) {
        -1 == this.findDataTableSelectIndex(lengthValue[numericValue4].uuid) && this.selectDataTableUuid.push(lengthValue[numericValue4].uuid);
      } else for (var numericValue5 = 0; numericValue5 < lengthValue2.length; numericValue5++) {
        var findDataTableSelectIndexValue2 = this.findDataTableSelectIndex(lengthValue2[numericValue5].uuid);
        -1 != findDataTableSelectIndexValue2 && this.selectDataTableUuid.splice(findDataTableSelectIndexValue2, 1);
      }
    },
    onClose: function () {
      this.editVisible = false;
      this.messageShowLoad = false;
    },
    getAllMibs: function () {
      var muidRecord2 = {
        muid: this.$route.params.uid,
        type: 1
      };
      this.dataSource = [];
      var componentInstance4 = this;
      this.messageShowLoad = true;
      snmpApi.snmpmodelgetmibs(muidRecord2).then(function (response4) {
        if (componentInstance4.messageShowLoad = false, response4.data.mibs.length > 0) {
          for (var resultRecord3 = {}, numericValue6 = 0; numericValue6 < response4.data.mibs.length; numericValue6++) {
            resultRecord3.key = numericValue6.toString();
            resultRecord3.oidName = response4.data.mibs[numericValue6].name;
            resultRecord3.oidPath = response4.data.mibs[numericValue6].oid;
            resultRecord3.oidType = response4.data.mibs[numericValue6].type;
            resultRecord3.oidAuth = response4.data.mibs[numericValue6].auth;
            resultRecord3.uuid = response4.data.mibs[numericValue6].uuid;
            resultRecord3.dataUnit = response4.data.mibs[numericValue6].unit;
            resultRecord3.alarm = parseInt(response4.data.mibs[numericValue6].alarm);
            resultRecord3.alarmLevel = response4.data.mibs[numericValue6].alarmLevel;
            resultRecord3.AlarmMessage = response4.data.mibs[numericValue6].AlarmMessage;
            resultRecord3.AlarmClearMessage = response4.data.mibs[numericValue6].AlarmClearMessage;
            resultRecord3.conversionExpression = response4.data.mibs[numericValue6].conversionExpression;
            resultRecord3.record = parseInt(response4.data.mibs[numericValue6].record);
            resultRecord3.RecordType = parseInt(response4.data.mibs[numericValue6].RecordType);
            resultRecord3.RecordDataCharge = response4.data.mibs[numericValue6].RecordDataCharge.toString();
            resultRecord3.recordInterval = parseInt(response4.data.mibs[numericValue6].recordInterval.toString());
            componentInstance4.dataSource.push(resultRecord3);
            resultRecord3 = {};
          }
          componentInstance4.cacheData = componentInstance4.dataSource.map(function (item2) {
            return extendsHelper({}, item2);
          });
        }
      });
    },
    handleChange: function (rowValue, payloadValue, valueA) {
      var computedValue = toConsumableArray(this.dataSource),
        memberValue = computedValue.filter(function (item3) {
          return payloadValue === item3.key;
        })[0];
      memberValue && (memberValue[valueA] = rowValue, this.dataSource = computedValue);
    },
    selectChange: function (valueB, valueC, valueD) {
      var computedValue2 = toConsumableArray(this.dataSource),
        memberValue2 = computedValue2.filter(function (item4) {
          return valueC === item4.key;
        })[0];
      memberValue2 && (memberValue2[valueD] = valueB, this.dataSource = computedValue2);
    },
    edit: function (recordItem) {
      var componentInstance5 = this;
      this.messageShowLoad = true;
      this.editingKey = recordItem.uuid;
      this.alarmStatus = parseInt(recordItem.alarm);
      this.recordStatus = parseInt(recordItem.record);
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordItem.RecordType ? recordItem.RecordType : 0;
      recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
      setTimeout(function () {
        componentInstance5.EditForm.setFieldsValue({
          name: recordItem.oidName,
          oid: recordItem.oidPath,
          dataType: recordItem.oidType,
          dataAuth: recordItem.oidAuth,
          dataUnit: recordItem.dataUnit,
          ConversionExpression: recordItem.conversionExpression
        });
        recordItem.alarm == 1 ? componentInstance5.EditForm.setFieldsValue({
          dataAlarm: recordItem.alarm.toString(),
          AlarmLevel: void 0 !== recordItem.alarmLevel ? recordItem.alarmLevel.toString() : "",
          dataRecord: void 0 !== recordItem.record ? recordItem.record.toString() : "0",
          AlarmMessage: void 0 !== recordItem.AlarmMessage ? recordItem.AlarmMessage : "",
          AlarmClearMessage: void 0 !== recordItem.AlarmClearMessage ? recordItem.AlarmClearMessage : ""
        }) : recordItem.record == 1 ? componentInstance5.EditForm.setFieldsValue({
          dataAlarm: void 0 !== recordItem.alarm ? recordItem.alarm.toString() : "0",
          dataRecord: recordItem.record.toString(),
          dataRecordType: void 0 !== recordItem.RecordType ? recordItem.RecordType.toString() : "",
          dataRecordChargeValue: void 0 !== recordItem.RecordDataCharge ? recordItem.RecordDataCharge.toString() : "",
          dataRecordTime: void 0 !== recordItem.recordInterval ? recordItem.recordInterval.toString() : ""
        }) : componentInstance5.EditForm.setFieldsValue({
          dataRecord: recordItem.record ? recordItem.record.toString() : "0",
          dataAlarm: recordItem.alarm ? recordItem.alarm.toString() : "0"
        });
        componentInstance5.messageShowLoad = false;
        componentInstance5.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var componentInstance6 = this;
      this.EditForm.validateFields(function (valueE) {
        if (!valueE) {
          componentInstance6.messageShowLoad = true;
          var muidRecord3 = {
              muid: componentInstance6.$route.params.uid,
              uuid: componentInstance6.editingKey,
              editData: {
                name: componentInstance6.EditForm.getFieldValue("name"),
                oid: componentInstance6.EditForm.getFieldValue("oid"),
                auth: componentInstance6.EditForm.getFieldValue("dataAuth"),
                type: componentInstance6.EditForm.getFieldValue("dataType"),
                unit: componentInstance6.EditForm.getFieldValue("dataUnit"),
                alarm: parseInt(componentInstance6.EditForm.getFieldValue("dataAlarm")),
                alarmLevel: parseInt(componentInstance6.EditForm.getFieldValue("AlarmLevel")),
                AlarmMessage: componentInstance6.EditForm.getFieldValue("AlarmMessage"),
                AlarmClearMessage: componentInstance6.EditForm.getFieldValue("AlarmClearMessage"),
                conversionExpression: componentInstance6.EditForm.getFieldValue("ConversionExpression"),
                record: componentInstance6.EditForm.getFieldValue("dataRecord") ? parseInt(componentInstance6.EditForm.getFieldValue("dataRecord")) : 0,
                RecordType: componentInstance6.EditForm.getFieldValue("dataRecordType") ? parseInt(componentInstance6.EditForm.getFieldValue("dataRecordType")) : 0,
                recordInterval: componentInstance6.EditForm.getFieldValue("dataRecordTime") ? parseInt(componentInstance6.EditForm.getFieldValue("dataRecordTime")) : 0,
                RecordDataCharge: componentInstance6.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstance6.EditForm.getFieldValue("dataRecordChargeValue").toString() : ""
              }
            },
            localValue = componentInstance6;
          snmpApi.modelDataEdit(muidRecord3).then(function (response5) {
            if (response5.data.code == 0) {
              var computedValue3 = toConsumableArray(localValue.dataSource),
                memberValue3 = computedValue3.filter(function (item5) {
                  return localValue.editingKey === item5.uuid;
                })[0];
              memberValue3 && (memberValue3.oidName = localValue.EditForm.getFieldValue("name"), memberValue3.oidPath = localValue.EditForm.getFieldValue("oid"), memberValue3.oidAuth = localValue.EditForm.getFieldValue("dataAuth"), memberValue3.oidType = localValue.EditForm.getFieldValue("dataType"), memberValue3.dataUnit = localValue.EditForm.getFieldValue("dataUnit"), memberValue3.alarm = parseInt(localValue.EditForm.getFieldValue("dataAlarm")), memberValue3.conversionExpression = localValue.EditForm.getFieldValue("ConversionExpression"), memberValue3.alarmLevel = parseInt(localValue.EditForm.getFieldValue("AlarmLevel")), memberValue3.AlarmMessage = localValue.EditForm.getFieldValue("AlarmMessage"), memberValue3.AlarmClearMessage = localValue.EditForm.getFieldValue("AlarmClearMessage"), memberValue3.record = parseInt(localValue.EditForm.getFieldValue("dataRecord")), memberValue3.recordInterval = parseInt(localValue.EditForm.getFieldValue("dataRecordTime")), memberValue3.RecordType = parseInt(localValue.EditForm.getFieldValue("dataRecordType")), memberValue3.RecordDataCharge = localValue.EditForm.getFieldValue("dataRecordChargeValue") ? localValue.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.dataSource = computedValue3);
              localValue.$message.success(localValue.$t("dataModel.saveSuccess"));
              localValue.editVisible = false;
            } else localValue.$message.error(localValue.$t("dataModel.saveFailed"));
            localValue.messageShowLoad = false;
          }).finally(function () {
            localValue.messageShowLoad = false;
          });
        }
      });
    },
    saveMibData: function () {
      var itemList2 = [];
      this.messageShowLoad = true;
      for (var numericValue7 = 0; numericValue7 < this.dataSource.length; numericValue7++) {
        var resultRecord4 = {};
        resultRecord4.muid = this.$route.params.uid;
        resultRecord4.name = this.dataSource[numericValue7].oidName;
        resultRecord4.oid = this.dataSource[numericValue7].oidPath;
        "" == this.dataSource[numericValue7].uuid || void 0 === this.dataSource[numericValue7].uuid ? resultRecord4.uuid = uuidGenerator.generateUuid.v1() : resultRecord4.uuid = this.dataSource[numericValue7].uuid;
        resultRecord4.auth = this.dataSource[numericValue7].oidAuth;
        resultRecord4.type = this.dataSource[numericValue7].oidType;
        resultRecord4.conversionExpression = void 0 !== this.dataSource[numericValue7].conversionExpression ? this.dataSource[numericValue7].conversionExpression : "";
        resultRecord4.alarmLevel = void 0 !== this.dataSource[numericValue7].alarmLevel ? this.dataSource[numericValue7].alarmLevel : 0;
        resultRecord4.AlarmClearMessage = void 0 !== this.dataSource[numericValue7].AlarmClearMessage ? this.dataSource[numericValue7].AlarmClearMessage : "";
        resultRecord4.AlarmMessage = void 0 !== this.dataSource[numericValue7].AlarmMessage ? this.dataSource[numericValue7].AlarmMessage : "";
        resultRecord4.alarm = void 0 !== this.dataSource[numericValue7].alarm ? parseInt(this.dataSource[numericValue7].alarm) : 0;
        resultRecord4.record = void 0 !== this.dataSource[numericValue7].record ? parseInt(this.dataSource[numericValue7].record) : 0;
        resultRecord4.recordInterval = void 0 !== this.dataSource[numericValue7].recordInterval ? parseInt(this.dataSource[numericValue7].recordInterval) : 0;
        resultRecord4.RecordType = void 0 !== this.dataSource[numericValue7].RecordType ? this.dataSource[numericValue7].RecordType : 0;
        resultRecord4.RecordDataCharge = void 0 !== this.dataSource[numericValue7].RecordDataCharge ? this.dataSource[numericValue7].RecordDataCharge : "";
        itemList2.push(resultRecord4);
        resultRecord4 = {};
      }
      var componentInstance7 = this;
      snmpApi.snmpmodelsavemib(itemList2).then(function (response6) {
        response6.data.code == 0 ? (componentInstance7.$message.success(componentInstance7.$t("dataModel.saveSuccess")), componentInstance7.getAllMibs()) : componentInstance7.$message.error(componentInstance7.$t("dataModel.saveFailed"));
        componentInstance7.messageShowLoad = false;
      }).catch(function () {
        componentInstance7.messageShowLoad = false;
        componentInstance7.$message.error(componentInstance7.$t("loginPage.serverError"), 3);
      });
    },
    mibImport: function (fileValue) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        if (this.$message.destroy(), responseValue.Code == 0) {
          var resultRecord5 = {};
          if (null != responseValue.Nodes) {
            this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.parseSuccess"));
            for (var numericValue8 = 0; numericValue8 < responseValue.Nodes.length; numericValue8++) "Unknown" != responseValue.Nodes[numericValue8].Access && null != responseValue.Nodes[numericValue8].Oid && (resultRecord5.key = numericValue8.toString(), resultRecord5.oidName = responseValue.Nodes[numericValue8].Name, resultRecord5.oidPath = responseValue.Nodes[numericValue8].Oid.join(".") + ".0", null == responseValue.Nodes[numericValue8].Type ? resultRecord5.oidType = responseValue.Nodes[numericValue8].Decl : resultRecord5.oidType = responseValue.Nodes[numericValue8].Type.BaseType, resultRecord5.oidAuth = responseValue.Nodes[numericValue8].Access, resultRecord5.uuid = "", resultRecord5.dataAlarm = 0, resultRecord5.dataRecord = 0, resultRecord5.dataRecordTime = 0, this.dataSource.push(resultRecord5), resultRecord5 = {});
            this.cacheData = this.dataSource.map(function (item6) {
              return extendsHelper({}, item6);
            });
          } else this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.parseFailed"));
        } else this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.parseFailed"));
      }
      this.messageShowLoad = false;
    },
    mibImportxml: function (fileValue2) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue2.file.status) {
        var responseValue2 = fileValue2.file.response;
        if (this.$message.destroy(), responseValue2.Code == 0) {
          var resultRecord6 = {};
          try {
            if (null != responseValue2.Nodes && null != responseValue2.Nodes.Instances) {
              this.$message.success("".concat(fileValue2.file.name, " ") + this.$t("dataModel.parseSuccess"));
              for (var numericValue9 = 0; numericValue9 < responseValue2.Nodes.Instances.Instance.length; numericValue9++) {
                resultRecord6.key = numericValue9.toString();
                resultRecord6.oidName = responseValue2.Nodes.Instances.Instance[numericValue9].Name;
                resultRecord6.oidPath = responseValue2.Nodes.Instances.Instance[numericValue9].Oid;
                "." == resultRecord6.oidPath.substr(0, 1) && (resultRecord6.oidPath = resultRecord6.oidPath.slice(1));
                resultRecord6.oidType = responseValue2.Nodes.Instances.Instance[numericValue9].ValueType;
                resultRecord6.oidAuth = "ReadWrite";
                resultRecord6.uuid = "";
                resultRecord6.dataAlarm = 0;
                resultRecord6.dataRecord = 0;
                resultRecord6.dataRecordTime = 0;
                this.dataSource.push(resultRecord6);
                resultRecord6 = {};
              }
              this.cacheData = this.dataSource.map(function (item7) {
                return extendsHelper({}, item7);
              });
            } else this.$message.error("".concat(fileValue2.file.name, " ") + this.$t("dataModel.parseFailed"));
          } catch (localValue2) {
            this.$message.error("".concat(fileValue2.file.name, " ") + this.$t("dataModel.parseFailed"));
          }
        } else this.$message.error("".concat(fileValue2.file.name, " ") + this.$t("dataModel.parseFailed"));
      }
      this.messageShowLoad = false;
    },
    getSingleModelDetail: function () {
      var componentInstance8 = this,
        uuidRecord = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      snmpApi.snmpmodelget(uuidRecord).then(function (response7) {
        componentInstance8.version = response7.data.data.version;
        componentInstance8.GetDisplayPage(response7.data.data.configUid);
        componentInstance8.$nextTick(function () {
          componentInstance8.messageShowLoad = false;
          componentInstance8.form.setFieldsValue({
            name: response7.data.data.name,
            dec: response7.data.data.dec,
            configurationModel: response7.data.data.configUid,
            configurationPageUUID: response7.data.data.PageUUID,
            port: response7.data.data.port.toString(),
            version: response7.data.data.version.toString(),
            gatherNumber: response7.data.data.gatherNumber.toString()
          });
          componentInstance8.version != 3 ? componentInstance8.form.setFieldsValue({
            writecomm: response7.data.data.writecomm,
            readcomm: response7.data.data.readcomm
          }) : componentInstance8.form.setFieldsValue({
            snmpUserName: response7.data.data.snmpUserName,
            snmpSecurityLevel: response7.data.data.snmpSecurityLevel.toString(),
            snmpAuthAlgorithm: response7.data.data.snmpAuthAlgorithm.toString(),
            snmpUserPassword: response7.data.data.snmpUserPassword,
            snmpPrivacyAlgorithm: response7.data.data.snmpPrivacyAlgorithm.toString(),
            snmpPrivacyPassword: response7.data.data.snmpPrivacyPassword
          });
        }, 500);
      });
    },
    onSubmit: function (event) {
      var componentInstance9 = this;
      event.preventDefault();
      this.form.validateFields(function (valueF) {
        if (!valueF) {
          componentInstance9.logging = true;
          componentInstance9.messageShowLoad = true;
          var uuidRecord2 = {
            uuid: componentInstance9.$route.params.uid,
            data: {
              name: componentInstance9.form.getFieldValue("name"),
              dec: componentInstance9.form.getFieldValue("dec"),
              configUid: componentInstance9.form.getFieldValue("configurationModel"),
              PageUUID: componentInstance9.form.getFieldValue("configurationPageUUID"),
              port: parseInt(componentInstance9.form.getFieldValue("port")),
              version: parseInt(componentInstance9.form.getFieldValue("version")),
              writecomm: componentInstance9.form.getFieldValue("writecomm"),
              readcomm: componentInstance9.form.getFieldValue("readcomm"),
              gatherNumber: parseInt(componentInstance9.form.getFieldValue("gatherNumber")),
              snmpUserName: componentInstance9.form.getFieldValue("snmpUserName"),
              snmpSecurityLevel: parseInt(componentInstance9.form.getFieldValue("snmpSecurityLevel")),
              snmpAuthAlgorithm: parseInt(componentInstance9.form.getFieldValue("snmpAuthAlgorithm")),
              snmpUserPassword: componentInstance9.form.getFieldValue("snmpUserPassword"),
              snmpPrivacyAlgorithm: parseInt(componentInstance9.form.getFieldValue("snmpPrivacyAlgorithm")),
              snmpPrivacyPassword: componentInstance9.form.getFieldValue("snmpPrivacyPassword")
            }
          };
          snmpApi.snmpmodeledit(uuidRecord2).then(componentInstance9.afterLogin);
        }
      });
    },
    afterLogin: function (response8) {
      this.logging = false;
      response8.data.code == 200 ? this.$message.success(this.$t("dataModel.editSuccess"), 3) : this.$message.error(this.$t("dataModel.editFailed"), 3);
      this.messageShowLoad = false;
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SnmpModel");
    },
    handleSelectChange: function (valueG) {
      this.version = parseInt(valueG);
    },
    deleteRecord: function () {
      var componentInstance10 = this;
      this.$confirm({
        content: componentInstance10.$t("dataModel.deleteConfirm"),
        okText: componentInstance10.$t("displayModel.ConfirmOk"),
        onOk: function () {
          if (componentInstance10.selectDataTableUuid.length != 0) {
            componentInstance10.messageShowLoad = true;
            var muidRecord4 = {
              muid: componentInstance10.$route.params.uid,
              uuid: componentInstance10.selectDataTableUuid
            };
            snmpApi.snmpmodeldeletemibs(muidRecord4).then(function (response9) {
              if (response9.data.code == 0) {
                componentInstance10.$message.success(componentInstance10.$t("dataModel.deleteSuccess"));
                for (var handleAction = function (valueH) {
                    componentInstance10.dataSource = componentInstance10.dataSource.filter(function (item8) {
                      return item8.uuid !== componentInstance10.selectDataTableUuid[valueH];
                    });
                    componentInstance10.selectedRows = componentInstance10.selectedRows.filter(function (item9) {
                      return item9.uuid !== componentInstance10.selectDataTableUuid[valueH];
                    });
                  }, numericValue10 = 0; numericValue10 < componentInstance10.selectDataTableUuid.length; numericValue10++) handleAction(numericValue10);
                componentInstance10.selectDataTableUuid = [];
              } else componentInstance10.$message.error(componentInstance10.$t("dataModel.deleteFailed"));
              componentInstance10.messageShowLoad = false;
            });
          }
        },
        cancelText: componentInstance10.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    alarmCharge: function (valueJ) {
      this.alarmStatus = parseInt(valueJ);
      var componentInstance11 = this;
      this.$nextTick(function () {
        componentInstance11.EditForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (valueK) {
      this.recordStatus = parseInt(valueK);
    },
    backToList: function () {
      this.$router.push("/DeviceModel/SnmpModel");
    },
    chargeDataRecordType: function (valueL) {
      this.DataRecordType = parseInt(valueL);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-6cefdac7.css */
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
  padding: 7px 7px;
  overflow-wrap: break-word;
}
.ant-form-item {
  margin-bottom: 5px;
}
</style>
