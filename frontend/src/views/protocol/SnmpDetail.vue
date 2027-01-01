<template>
<a-card v-if="1==defaultTabKey">
  <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
    <a-form :form="form" @submit="onSubmit">
      <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
          <template v-for="(item, index) in configurationModel">
            <a-select-option :value="item.uuid" :key="index">
              {{ item.name }}</a-select-option>
            </template>
          </a-select>
        </a-form-item>
        <a-form-item :label="$t('device.deviceConfigurationPageName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-select v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
            <template v-for="(item, index) in displayPageList">
              <a-select-option :value="item.value" :key="index">
                {{ item.label }}</a-select-option>
              </template>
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
                <template v-if="3===version">
                  <div>
                    <a-form-item :label="$t('dataModel.snmpUserName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input-password autocomplete="autocomplete" v-decorator="['snmpUserName',{rules:[{required:true,message:$t('dataModel.snmpUserName'),whitespace:true}]}]">
                      </a-input-password>
                    </a-form-item>
                    <a-form-item :label="$t('dataModel.snmpSecurityLevel')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select autocomplete="autocomplete" v-decorator="['snmpSecurityLevel',{rules:[{required:true,message:$t('dataModel.snmpSecurityLevel'),whitespace:true}]}]">
                        <a-select-option value="1">
                          {{ $t('dataModel.snmpLevelNoAuthNoPrivacy') }}</a-select-option>
                          <a-select-option value="2">
                            {{ $t('dataModel.snmpLevelAuthNoPrivacy') }}</a-select-option>
                            <a-select-option value="3">
                              {{ $t('dataModel.snmpLevelAuthPrivacy') }}</a-select-option>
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
                                  <a-form-item style="margin-top: 24px" :wrapperCol="{span:10,offset:7}">
                                    <a-button type="primary" htmlType="submit">
                                      {{ $t('dataModel.edit') }}</a-button>
                                      <a-button style="margin-left: 8px" @click="onBlackCLK()">
                                        {{ $t('dataModel.back') }}</a-button>
                                      </a-form-item>
                                    </a-form>
                                  </a-spin>
                                </a-card>
                                <a-card v-else-if="2==defaultTabKey">
                                  <a-space class="operator">
                                    <a-upload name="file" :multiple="false" :action="importUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="mibImport">
                                      <a-button type="primary">
                                        <a-icon type="upload">
                                        </a-icon>
                                        {{ $t('dataModel.importMib') }}</a-button>
                                      </a-upload>
                                      <a-upload name="file" :multiple="false" :action="importXML" :showUploadList="false" :beforeUpload="beforeUpload" @change="mibImportxml">
                                        <a-button type="primary">
                                          <a-icon type="upload">
                                          </a-icon>
                                          {{ $t('dataModel.importXML') }}</a-button>
                                        </a-upload>
                                        <a-button @click="saveMibData()">
                                          <a-icon type="save">
                                          </a-icon>
                                          {{ $t('dataModel.saveMib') }}</a-button>
                                          <a-button type="danger" :disabled="0==selectDataTableUuid.length" @click="deleteRecord">
                                            <a-icon type="delete">
                                            </a-icon>
                                            {{ $t('dataModel.delete') }}</a-button>
                                            <a-button @click="backToList">
                                              <a-icon type="backward">
                                              </a-icon>
                                              {{ $t('dataModel.modbusModel.Back') }}</a-button>
                                              <a-button type="link">
                                                <a href="http://www.ismctl.com/ism/templete.zip">
                                                  {{ $t('dataModel.SnmpTempleteFile') }}</a>
                                                </a-button>
                                              </a-space>
                                              <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                <a-table class="ant-table-tbody" rowKey="oidPath" :pagination="pagination" :row-selection="rowSelection" :columns="columns" :data-source="dataSource">
                                                  <template v-for="(item, index) in columns">
                                                    <template :slot="item.slotName">
                                                      <span :key="index">
                                                        {{ $t(item.slotName) }}</span>
                                                      </template>
                                                    </template>
                                                    <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                                                      <div style="padding: 8px">
                                                        <a-input style="width: 188px; margin-bottom: 8px; display: block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                                                        </a-input>
                                                        <a-button style="width: 90px; margin-right: 8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                                                          {{ $t('readData.Search') }}</a-button>
                                                          <a-button style="width: 90px" size="small" @click="handleReset(clearFilters)">
                                                            {{ $t('readData.Reset') }}</a-button>
                                                          </div>
                                                        </template>
                                                        <template #filterIcon="slotScope">
                                                          <a-icon :style="{color:slotScope?'#108ee9':void 0}" type="search">
                                                          </a-icon>
                                                        </template>
                                                        <template #customRender="slotScope, slotData, slotPosition, slotMeta">
                                                          <template v-if="searchText&amp;&amp;searchedColumn===slotMeta.dataIndex">
                                                            <span>
                                                              <template v-for="(item, index) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                                                                <template v-if="item.toLowerCase()===searchText.toLowerCase()">
                                                                  <mark class="highlight" :key="index">
                                                                    {{ item }}</mark>
                                                                  </template>
                                                                  <template v-else>
                                                                    {{ item }}</template>
                                                                  </template>
                                                                </span>
                                                              </template>
                                                              <template v-else>
                                                                {{ slotScope }}</template>
                                                              </template>
                                                              <template #action="slotScope, slotData">
                                                                <div class="editable-row-operations">
                                                                  <span>
                                                                    <a @click="edit(slotData)">
                                                                      <a-icon type="edit">
                                                                      </a-icon>
                                                                      {{ $t('dataModel.edit') }}</a>
                                                                    </span>
                                                                  </div>
                                                                </template>
                                                              </a-table>
                                                              <a-drawer :title="$t('dataModel.EditDataModel')" :width="720" :visible="editVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                                                <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                                  <a-form :form="EditForm" layout="vertical">
                                                                    <a-row :gutter="16">
                                                                      <a-col :span="12">
                                                                        <a-form-item :label="$t('dataModel.editData.dataName')">
                                                                          <a-input v-decorator="['name',{rules:[{required:true,message:$t('dataModel.editData.dataName')}]}]">
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                      <a-col :span="12">
                                                                        <a-form-item :label="$t('dataModel.editData.OID')">
                                                                          <a-input v-decorator="['oid',{rules:[{required:true,message:$t('dataModel.editData.OID')}]}]">
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                    </a-row>
                                                                    <a-row :gutter="16">
                                                                      <a-col :span="12">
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
                                                                                        <a-col :span="12">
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
                                                                                                  <a-col :span="12">
                                                                                                    <a-form-item :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                                                      <a-tooltip placement="top">
                                                                                                        <template slot="title">
                                                                                                          <span>
                                                                                                            {{ $t('dataModel.modbusModel.ConversionExpressionTips') }}</span>
                                                                                                          </template>
                                                                                                          <a-input autocomplete="autocomplete" v-decorator="['ConversionExpression',{rules:[{required:false,message:$t('dataModel.modbusModel.ConversionExpression')}]}]">
                                                                                                          </a-input>
                                                                                                        </a-tooltip>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                    <a-col :span="12">
                                                                                                      <a-form-item :label="$t('dataModel.editData.dataUnit')">
                                                                                                        <a-input autocomplete="autocomplete" v-decorator="['dataUnit',{rules:[{required:false,message:$t('dataModel.editData.dataUnit')}]}]">
                                                                                                        </a-input>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                    <a-col :span="12">
                                                                                                      <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                                                                                        <a-tooltip placement="top">
                                                                                                          <template slot="title">
                                                                                                            <span>
                                                                                                              {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                                                                            </template>
                                                                                                            <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                                                                                              <a-select-option value="1">
                                                                                                                {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                                <a-select-option value="0">
                                                                                                                  {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                                </a-select>
                                                                                                              </a-tooltip>
                                                                                                            </a-form-item>
                                                                                                          </a-col>
                                                                                                          <template v-if="alarmStatus">
                                                                                                            <div>
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :label="$t('dataModel.AlarmLevel')">
                                                                                                                  <a-select autocomplete="autocomplete" v-decorator="['AlarmLevel',{rules:[{required:true,message:$t('dataModel.AlarmLevel')}]}]">
                                                                                                                    <a-select-option value="0">
                                                                                                                      {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                                                                                      <a-select-option value="1">
                                                                                                                        {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                                                                                        <a-select-option value="2">
                                                                                                                          {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                                                                                          <a-select-option value="3">
                                                                                                                            {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                                                                                            <a-select-option value="4">
                                                                                                                              {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                                                                                            </a-select>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                        <a-col :span="12">
                                                                                                                          <a-form-item :label="$t('dataModel.editData.AlarmMessage')">
                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="['AlarmMessage',{rules:[{required:true,message:$t('dataModel.editData.AlarmMessage')}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                        <a-col :span="12">
                                                                                                                          <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')">
                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="['AlarmClearMessage',{rules:[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </div>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                      <div>
                                                                                                                        <a-col :span="12">
                                                                                                                          <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                                                                                            <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                                                                                              <a-select-option value="1" selectd="">
                                                                                                                                {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                                                <a-select-option value="0">
                                                                                                                                  {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                                                </a-select>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                            <template v-if="recordStatus">
                                                                                                                              <a-col :span="12">
                                                                                                                                <a-form-item :label="$t('dataModel.dataRecordType')">
                                                                                                                                  <a-select autocomplete="autocomplete" v-decorator="['dataRecordType',{rules:[{required:true,message:$t('dataModel.dataRecordType')}],initialValue:'0'}]" @change="chargeDataRecordType">
                                                                                                                                    <a-select-option value="1">
                                                                                                                                      {{ $t('dataModel.dataRecordTimely') }}</a-select-option>
                                                                                                                                      <a-select-option value="0">
                                                                                                                                        {{ $t('dataModel.dataRecordCharge') }}</a-select-option>
                                                                                                                                        <a-select-option value="2">
                                                                                                                                          {{ $t('dataModel.dataRecordNow') }}</a-select-option>
                                                                                                                                          <a-select-option value="3">
                                                                                                                                            {{ $t('dataModel.dataRecordChangeRate') }}</a-select-option>
                                                                                                                                          </a-select>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-col>
                                                                                                                                    </template>
                                                                                                                                    <template v-if="!(!recordStatus||0!=DataRecordType&amp;&amp;3!=DataRecordType)">
                                                                                                                                      <a-col :span="12">
                                                                                                                                        <a-form-item :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                                                          <a-input style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordChargeValue',{rules:[{required:true,message:$t('dataModel.dataRecordChargeValue')}]}]">
                                                                                                                                          </a-input>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-col>
                                                                                                                                    </template>
                                                                                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                                                      <a-col :span="12">
                                                                                                                                        <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                                          <a-input-number style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordTime',{rules:[{required:true,message:$t('dataModel.editData.dataRecordTime')}]}]">
                                                                                                                                          </a-input-number>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-col>
                                                                                                                                    </template>
                                                                                                                                  </div>
                                                                                                                                </template>
                                                                                                                              </a-row>
                                                                                                                            </a-form>
                                                                                                                          </a-spin>
                                                                                                                          <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                                                                                            <a-button :style="{marginRight:'8px'}" type="primary" @click="save()">
                                                                                                                              {{ $t('device.EditButton') }}</a-button>
                                                                                                                              <a-button @click="onClose">
                                                                                                                                {{ $t('device.CancelButton') }}</a-button>
                                                                                                                              </div>
                                                                                                                            </a-drawer>
                                                                                                                          </a-spin>
                                                                                                                        </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as snmpApi from "@/api/services/SnmpApi";
import * as routes from "@/constants/Routes";
import * as uuidGenerator from "@/utils/modules/UuidGenerator";
import * as displayModelApi from "@/api/services/DisplayModelApi";
var itemList: any[] = [];
export default defineLooseComponent({
  name: "SnmpModelImport",
  data: function(this: any) {
    var componentInstance = this;
    return this.cacheData = itemList.map(function(this: any, entryItem?: any) {
      return extendsHelper({}, entryItem);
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
        onFilter: function(this: any, toLowerCaseValue?: any, oidNameValue?: any) {
          return oidNameValue.oidName.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function(this: any, itemValue?: any) {
          itemValue && setTimeout(function(this: any) {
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
  activated: function(this: any) {
    this._hasBeenActivated && this.refreshRouteData();
    this._hasBeenActivated = true;
  },
  mounted: function(this: any) {
    this.getConfigurationModel();
    this.refreshRouteData();
  },
  computed: {
    desc: function(this: any) {
      return this.$t("pageDesc");
    }
  },
  authorize: {
    deleteRecord: "delete",
    DelMibs: "delete"
  },
  methods: {
    refreshRouteData: function(this: any) {
      this.defaultTabKey = this.$route.params.tab;
      this.defaultTabKey == 1 ? this.getSingleModelDetail() : this.getAllMibs();
    },
    beforeUpload: function(this: any) {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    getConfigurationModel: function(this: any) {
      this.configurationModel = [];
      var componentInstanceSecondary = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function(this: any, response?: any) {
        var resultRecord: any = {};
        if (null != response.data.list) {
          for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
            resultRecord.name = response.data.list[numericValue].name;
            resultRecord.description = response.data.list[numericValue].description;
            resultRecord.uuid = response.data.list[numericValue].displayUid;
            componentInstanceSecondary.configurationModel.push(resultRecord);
            resultRecord = {};
          }
        }
      });
    },
    GetDisplayPage: function(this: any, currentValue?: any) {
      var muidRecord: Record<string, any> = {
          muid: currentValue
        },
        componentInstanceTertiary = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function(this: any, responseSecondary?: any) {
        if (componentInstanceTertiary.displayPageList = [], responseSecondary.data.code == 0) {
          var layerValue = responseSecondary.data.layer;
          if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
            var resultRecordSecondary: any = {};
            resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
            resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
            resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
            resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
            componentInstanceTertiary.displayPageList.push(resultRecordSecondary);
          }
        }
      });
    },
    handleSearch: function(this: any, fieldValue?: any, entryValue?: any, dataValue?: any) {
      entryValue();
      this.searchText = fieldValue[0];
      this.searchedColumn = dataValue;
    },
    handleReset: function(this: any, optionValue?: any) {
      optionValue();
      this.searchText = "";
    },
    findDataTableSelectIndex: function(this: any, inputValue?: any) {
      for (var numericValueTertiary = 0; numericValueTertiary < this.selectDataTableUuid.length; numericValueTertiary++) if (this.selectDataTableUuid[numericValueTertiary] == inputValue) return numericValueTertiary;
      return -1;
    },
    onDataTableSelect: function(this: any, recordData?: any, resultValue?: any, selectedValue?: any) {
      if (resultValue) this.selectDataTableUuid.push(recordData.uuid);else {
        var findDataTableSelectIndexValue = this.findDataTableSelectIndex(recordData.uuid);
        -1 != findDataTableSelectIndexValue && this.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
      }
    },
    onDataTableSelectAll: function(this: any, cellValue?: any, lengthValue?: any, lengthValueSecondary?: any) {
      if (cellValue) for (var numericValueQuaternary = 0; numericValueQuaternary < lengthValue.length; numericValueQuaternary++) {
        -1 == this.findDataTableSelectIndex(lengthValue[numericValueQuaternary].uuid) && this.selectDataTableUuid.push(lengthValue[numericValueQuaternary].uuid);
      } else for (var numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) {
        var findDataTableSelectIndexValueSecondary = this.findDataTableSelectIndex(lengthValueSecondary[numericValueQuinary].uuid);
        -1 != findDataTableSelectIndexValueSecondary && this.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
      }
    },
    onClose: function(this: any) {
      this.editVisible = false;
      this.messageShowLoad = false;
    },
    getAllMibs: function(this: any) {
      var muidRecordSecondary: Record<string, any> = {
        muid: this.$route.params.uid,
        type: 1
      };
      this.dataSource = [];
      var componentInstanceQuaternary = this;
      this.messageShowLoad = true;
      snmpApi.snmpmodelgetmibs(muidRecordSecondary).then(function(this: any, responseTertiary?: any) {
        if (componentInstanceQuaternary.messageShowLoad = false, responseTertiary.data.mibs.length > 0) {
          for (var resultRecordTertiary: any = {}, numericValueSenary = 0; numericValueSenary < responseTertiary.data.mibs.length; numericValueSenary++) {
            resultRecordTertiary.key = numericValueSenary.toString();
            resultRecordTertiary.oidName = responseTertiary.data.mibs[numericValueSenary].name;
            resultRecordTertiary.oidPath = responseTertiary.data.mibs[numericValueSenary].oid;
            resultRecordTertiary.oidType = responseTertiary.data.mibs[numericValueSenary].type;
            resultRecordTertiary.oidAuth = responseTertiary.data.mibs[numericValueSenary].auth;
            resultRecordTertiary.uuid = responseTertiary.data.mibs[numericValueSenary].uuid;
            resultRecordTertiary.dataUnit = responseTertiary.data.mibs[numericValueSenary].unit;
            resultRecordTertiary.alarm = parseInt(responseTertiary.data.mibs[numericValueSenary].alarm);
            resultRecordTertiary.alarmLevel = responseTertiary.data.mibs[numericValueSenary].alarmLevel;
            resultRecordTertiary.AlarmMessage = responseTertiary.data.mibs[numericValueSenary].AlarmMessage;
            resultRecordTertiary.AlarmClearMessage = responseTertiary.data.mibs[numericValueSenary].AlarmClearMessage;
            resultRecordTertiary.conversionExpression = responseTertiary.data.mibs[numericValueSenary].conversionExpression;
            resultRecordTertiary.record = parseInt(responseTertiary.data.mibs[numericValueSenary].record);
            resultRecordTertiary.RecordType = parseInt(responseTertiary.data.mibs[numericValueSenary].RecordType);
            resultRecordTertiary.RecordDataCharge = responseTertiary.data.mibs[numericValueSenary].RecordDataCharge.toString();
            resultRecordTertiary.recordInterval = parseInt(responseTertiary.data.mibs[numericValueSenary].recordInterval.toString());
            componentInstanceQuaternary.dataSource.push(resultRecordTertiary);
            resultRecordTertiary = {};
          }
          componentInstanceQuaternary.cacheData = componentInstanceQuaternary.dataSource.map(function(this: any, entryItemSecondary?: any) {
            return extendsHelper({}, entryItemSecondary);
          });
        }
      });
    },
    handleChange: function(this: any, rowValue?: any, payloadValue?: any, fieldValueSecondary?: any) {
      var computedValue = toConsumableArray(this.dataSource),
        memberValue = computedValue.filter(function(this: any, entryItemTertiary?: any) {
          return payloadValue === entryItemTertiary.key;
        })[0];
      memberValue && (memberValue[fieldValueSecondary] = rowValue, this.dataSource = computedValue);
    },
    selectChange: function(this: any, fieldValueTertiary?: any, fieldValueQuaternary?: any, fieldValueQuinary?: any) {
      var computedValueSecondary = toConsumableArray(this.dataSource),
        memberValueSecondary = computedValueSecondary.filter(function(this: any, entryItemQuaternary?: any) {
          return fieldValueQuaternary === entryItemQuaternary.key;
        })[0];
      memberValueSecondary && (memberValueSecondary[fieldValueQuinary] = fieldValueTertiary, this.dataSource = computedValueSecondary);
    },
    edit: function(this: any, recordItem?: any) {
      var componentInstanceQuinary = this;
      this.messageShowLoad = true;
      this.editingKey = recordItem.uuid;
      this.alarmStatus = parseInt(recordItem.alarm);
      this.recordStatus = parseInt(recordItem.record);
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordItem.RecordType ? recordItem.RecordType : 0;
      recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
      setTimeout(function(this: any) {
        componentInstanceQuinary.EditForm.setFieldsValue({
          name: recordItem.oidName,
          oid: recordItem.oidPath,
          dataType: recordItem.oidType,
          dataAuth: recordItem.oidAuth,
          dataUnit: recordItem.dataUnit,
          ConversionExpression: recordItem.conversionExpression
        });
        recordItem.alarm == 1 ? componentInstanceQuinary.EditForm.setFieldsValue({
          dataAlarm: recordItem.alarm.toString(),
          AlarmLevel: void 0 !== recordItem.alarmLevel ? recordItem.alarmLevel.toString() : "",
          dataRecord: void 0 !== recordItem.record ? recordItem.record.toString() : "0",
          AlarmMessage: void 0 !== recordItem.AlarmMessage ? recordItem.AlarmMessage : "",
          AlarmClearMessage: void 0 !== recordItem.AlarmClearMessage ? recordItem.AlarmClearMessage : ""
        }) : recordItem.record == 1 ? componentInstanceQuinary.EditForm.setFieldsValue({
          dataAlarm: void 0 !== recordItem.alarm ? recordItem.alarm.toString() : "0",
          dataRecord: recordItem.record.toString(),
          dataRecordType: void 0 !== recordItem.RecordType ? recordItem.RecordType.toString() : "",
          dataRecordChargeValue: void 0 !== recordItem.RecordDataCharge ? recordItem.RecordDataCharge.toString() : "",
          dataRecordTime: void 0 !== recordItem.recordInterval ? recordItem.recordInterval.toString() : ""
        }) : componentInstanceQuinary.EditForm.setFieldsValue({
          dataRecord: recordItem.record ? recordItem.record.toString() : "0",
          dataAlarm: recordItem.alarm ? recordItem.alarm.toString() : "0"
        });
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function(this: any) {
      var componentInstanceSenary = this;
      this.EditForm.validateFields(function(this: any, fieldValueSenary?: any) {
        if (!fieldValueSenary) {
          componentInstanceSenary.messageShowLoad = true;
          var muidRecordTertiary: Record<string, any> = {
              muid: componentInstanceSenary.$route.params.uid,
              uuid: componentInstanceSenary.editingKey,
              editData: {
                name: componentInstanceSenary.EditForm.getFieldValue("name"),
                oid: componentInstanceSenary.EditForm.getFieldValue("oid"),
                auth: componentInstanceSenary.EditForm.getFieldValue("dataAuth"),
                type: componentInstanceSenary.EditForm.getFieldValue("dataType"),
                unit: componentInstanceSenary.EditForm.getFieldValue("dataUnit"),
                alarm: parseInt(componentInstanceSenary.EditForm.getFieldValue("dataAlarm")),
                alarmLevel: parseInt(componentInstanceSenary.EditForm.getFieldValue("AlarmLevel")),
                AlarmMessage: componentInstanceSenary.EditForm.getFieldValue("AlarmMessage"),
                AlarmClearMessage: componentInstanceSenary.EditForm.getFieldValue("AlarmClearMessage"),
                conversionExpression: componentInstanceSenary.EditForm.getFieldValue("ConversionExpression"),
                record: componentInstanceSenary.EditForm.getFieldValue("dataRecord") ? parseInt(componentInstanceSenary.EditForm.getFieldValue("dataRecord")) : 0,
                RecordType: componentInstanceSenary.EditForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.EditForm.getFieldValue("dataRecordType")) : 0,
                recordInterval: componentInstanceSenary.EditForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.EditForm.getFieldValue("dataRecordTime")) : 0,
                RecordDataCharge: componentInstanceSenary.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.EditForm.getFieldValue("dataRecordChargeValue").toString() : ""
              }
            },
            localValue = componentInstanceSenary;
          snmpApi.modelDataEdit(muidRecordTertiary).then(function(this: any, responseQuaternary?: any) {
            if (responseQuaternary.data.code == 0) {
              var computedValueTertiary = toConsumableArray(localValue.dataSource),
                memberValueTertiary = computedValueTertiary.filter(function(this: any, entryItemQuinary?: any) {
                  return localValue.editingKey === entryItemQuinary.uuid;
                })[0];
              memberValueTertiary && (memberValueTertiary.oidName = localValue.EditForm.getFieldValue("name"), memberValueTertiary.oidPath = localValue.EditForm.getFieldValue("oid"), memberValueTertiary.oidAuth = localValue.EditForm.getFieldValue("dataAuth"), memberValueTertiary.oidType = localValue.EditForm.getFieldValue("dataType"), memberValueTertiary.dataUnit = localValue.EditForm.getFieldValue("dataUnit"), memberValueTertiary.alarm = parseInt(localValue.EditForm.getFieldValue("dataAlarm")), memberValueTertiary.conversionExpression = localValue.EditForm.getFieldValue("ConversionExpression"), memberValueTertiary.alarmLevel = parseInt(localValue.EditForm.getFieldValue("AlarmLevel")), memberValueTertiary.AlarmMessage = localValue.EditForm.getFieldValue("AlarmMessage"), memberValueTertiary.AlarmClearMessage = localValue.EditForm.getFieldValue("AlarmClearMessage"), memberValueTertiary.record = parseInt(localValue.EditForm.getFieldValue("dataRecord")), memberValueTertiary.recordInterval = parseInt(localValue.EditForm.getFieldValue("dataRecordTime")), memberValueTertiary.RecordType = parseInt(localValue.EditForm.getFieldValue("dataRecordType")), memberValueTertiary.RecordDataCharge = localValue.EditForm.getFieldValue("dataRecordChargeValue") ? localValue.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.dataSource = computedValueTertiary);
              localValue.$message.success(localValue.$t("dataModel.saveSuccess"));
              localValue.editVisible = false;
            } else localValue.$message.error(localValue.$t("dataModel.saveFailed"));
            localValue.messageShowLoad = false;
          }).finally(function(this: any) {
            localValue.messageShowLoad = false;
          });
        }
      });
    },
    saveMibData: function(this: any) {
      var itemListSecondary: any[] = [];
      this.messageShowLoad = true;
      for (var numericValueSeptenary = 0; numericValueSeptenary < this.dataSource.length; numericValueSeptenary++) {
        var resultRecordQuaternary: any = {};
        resultRecordQuaternary.muid = this.$route.params.uid;
        resultRecordQuaternary.name = this.dataSource[numericValueSeptenary].oidName;
        resultRecordQuaternary.oid = this.dataSource[numericValueSeptenary].oidPath;
        "" == this.dataSource[numericValueSeptenary].uuid || void 0 === this.dataSource[numericValueSeptenary].uuid ? resultRecordQuaternary.uuid = (uuidGenerator.generateUuid as any).v1() : resultRecordQuaternary.uuid = this.dataSource[numericValueSeptenary].uuid;
        resultRecordQuaternary.auth = this.dataSource[numericValueSeptenary].oidAuth;
        resultRecordQuaternary.type = this.dataSource[numericValueSeptenary].oidType;
        resultRecordQuaternary.conversionExpression = void 0 !== this.dataSource[numericValueSeptenary].conversionExpression ? this.dataSource[numericValueSeptenary].conversionExpression : "";
        resultRecordQuaternary.alarmLevel = void 0 !== this.dataSource[numericValueSeptenary].alarmLevel ? this.dataSource[numericValueSeptenary].alarmLevel : 0;
        resultRecordQuaternary.AlarmClearMessage = void 0 !== this.dataSource[numericValueSeptenary].AlarmClearMessage ? this.dataSource[numericValueSeptenary].AlarmClearMessage : "";
        resultRecordQuaternary.AlarmMessage = void 0 !== this.dataSource[numericValueSeptenary].AlarmMessage ? this.dataSource[numericValueSeptenary].AlarmMessage : "";
        resultRecordQuaternary.alarm = void 0 !== this.dataSource[numericValueSeptenary].alarm ? parseInt(this.dataSource[numericValueSeptenary].alarm) : 0;
        resultRecordQuaternary.record = void 0 !== this.dataSource[numericValueSeptenary].record ? parseInt(this.dataSource[numericValueSeptenary].record) : 0;
        resultRecordQuaternary.recordInterval = void 0 !== this.dataSource[numericValueSeptenary].recordInterval ? parseInt(this.dataSource[numericValueSeptenary].recordInterval) : 0;
        resultRecordQuaternary.RecordType = void 0 !== this.dataSource[numericValueSeptenary].RecordType ? this.dataSource[numericValueSeptenary].RecordType : 0;
        resultRecordQuaternary.RecordDataCharge = void 0 !== this.dataSource[numericValueSeptenary].RecordDataCharge ? this.dataSource[numericValueSeptenary].RecordDataCharge : "";
        itemListSecondary.push(resultRecordQuaternary);
        resultRecordQuaternary = {};
      }
      var componentInstanceSeptenary = this;
      snmpApi.snmpmodelsavemib(itemListSecondary).then(function(this: any, responseQuinary?: any) {
        responseQuinary.data.code == 0 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("dataModel.saveSuccess")), componentInstanceSeptenary.getAllMibs()) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.saveFailed"));
        componentInstanceSeptenary.messageShowLoad = false;
      }).catch(function(this: any) {
        componentInstanceSeptenary.messageShowLoad = false;
        componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
      });
    },
    mibImport: function(this: any, fileValue?: any) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        if (this.$message.destroy(), responseValue.Code == 0) {
          var resultRecordQuinary: any = {};
          if (null != responseValue.Nodes) {
            this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.parseSuccess"));
            for (var numericValueOctonary = 0; numericValueOctonary < responseValue.Nodes.length; numericValueOctonary++) "Unknown" != responseValue.Nodes[numericValueOctonary].Access && null != responseValue.Nodes[numericValueOctonary].Oid && (resultRecordQuinary.key = numericValueOctonary.toString(), resultRecordQuinary.oidName = responseValue.Nodes[numericValueOctonary].Name, resultRecordQuinary.oidPath = responseValue.Nodes[numericValueOctonary].Oid.join(".") + ".0", null == responseValue.Nodes[numericValueOctonary].Type ? resultRecordQuinary.oidType = responseValue.Nodes[numericValueOctonary].Decl : resultRecordQuinary.oidType = responseValue.Nodes[numericValueOctonary].Type.BaseType, resultRecordQuinary.oidAuth = responseValue.Nodes[numericValueOctonary].Access, resultRecordQuinary.uuid = "", resultRecordQuinary.dataAlarm = 0, resultRecordQuinary.dataRecord = 0, resultRecordQuinary.dataRecordTime = 0, this.dataSource.push(resultRecordQuinary), resultRecordQuinary = {});
            this.cacheData = this.dataSource.map(function(this: any, entryItemSenary?: any) {
              return extendsHelper({}, entryItemSenary);
            });
          } else this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.parseFailed"));
        } else this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.parseFailed"));
      }
      this.messageShowLoad = false;
    },
    mibImportxml: function(this: any, fileValueSecondary?: any) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValueSecondary.file.status) {
        var responseValueSecondary = fileValueSecondary.file.response;
        if (this.$message.destroy(), responseValueSecondary.Code == 0) {
          var resultRecordSenary: any = {};
          try {
            if (null != responseValueSecondary.Nodes && null != responseValueSecondary.Nodes.Instances) {
              this.$message.success("".concat(fileValueSecondary.file.name, " ") + this.$t("dataModel.parseSuccess"));
              for (var numericValueNonary = 0; numericValueNonary < responseValueSecondary.Nodes.Instances.Instance.length; numericValueNonary++) {
                resultRecordSenary.key = numericValueNonary.toString();
                resultRecordSenary.oidName = responseValueSecondary.Nodes.Instances.Instance[numericValueNonary].Name;
                resultRecordSenary.oidPath = responseValueSecondary.Nodes.Instances.Instance[numericValueNonary].Oid;
                "." == resultRecordSenary.oidPath.substr(0, 1) && (resultRecordSenary.oidPath = resultRecordSenary.oidPath.slice(1));
                resultRecordSenary.oidType = responseValueSecondary.Nodes.Instances.Instance[numericValueNonary].ValueType;
                resultRecordSenary.oidAuth = "ReadWrite";
                resultRecordSenary.uuid = "";
                resultRecordSenary.dataAlarm = 0;
                resultRecordSenary.dataRecord = 0;
                resultRecordSenary.dataRecordTime = 0;
                this.dataSource.push(resultRecordSenary);
                resultRecordSenary = {};
              }
              this.cacheData = this.dataSource.map(function(this: any, entryItemSeptenary?: any) {
                return extendsHelper({}, entryItemSeptenary);
              });
            } else this.$message.error("".concat(fileValueSecondary.file.name, " ") + this.$t("dataModel.parseFailed"));
          } catch (currentValueSecondary: any) {
            this.$message.error("".concat(fileValueSecondary.file.name, " ") + this.$t("dataModel.parseFailed"));
          }
        } else this.$message.error("".concat(fileValueSecondary.file.name, " ") + this.$t("dataModel.parseFailed"));
      }
      this.messageShowLoad = false;
    },
    getSingleModelDetail: function(this: any) {
      var componentInstanceOctonary = this,
        uuidRecord: Record<string, any> = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      snmpApi.snmpmodelget(uuidRecord).then(function(this: any, responseSenary?: any) {
        componentInstanceOctonary.version = responseSenary.data.data.version;
        componentInstanceOctonary.GetDisplayPage(responseSenary.data.data.configUid);
        componentInstanceOctonary.$nextTick(function(this: any) {
          componentInstanceOctonary.messageShowLoad = false;
          componentInstanceOctonary.form.setFieldsValue({
            name: responseSenary.data.data.name,
            dec: responseSenary.data.data.dec,
            configurationModel: responseSenary.data.data.configUid,
            configurationPageUUID: responseSenary.data.data.PageUUID,
            port: responseSenary.data.data.port.toString(),
            version: responseSenary.data.data.version.toString(),
            gatherNumber: responseSenary.data.data.gatherNumber.toString()
          });
          componentInstanceOctonary.version != 3 ? componentInstanceOctonary.form.setFieldsValue({
            writecomm: responseSenary.data.data.writecomm,
            readcomm: responseSenary.data.data.readcomm
          }) : componentInstanceOctonary.form.setFieldsValue({
            snmpUserName: responseSenary.data.data.snmpUserName,
            snmpSecurityLevel: responseSenary.data.data.snmpSecurityLevel.toString(),
            snmpAuthAlgorithm: responseSenary.data.data.snmpAuthAlgorithm.toString(),
            snmpUserPassword: responseSenary.data.data.snmpUserPassword,
            snmpPrivacyAlgorithm: responseSenary.data.data.snmpPrivacyAlgorithm.toString(),
            snmpPrivacyPassword: responseSenary.data.data.snmpPrivacyPassword
          });
        }, 500);
      });
    },
    onSubmit: function(this: any, event?: any) {
      var componentInstanceNonary = this;
      event.preventDefault();
      this.form.validateFields(function(this: any, fieldValueSeptenary?: any) {
        if (!fieldValueSeptenary) {
          componentInstanceNonary.logging = true;
          componentInstanceNonary.messageShowLoad = true;
          var uuidRecordSecondary: Record<string, any> = {
            uuid: componentInstanceNonary.$route.params.uid,
            data: {
              name: componentInstanceNonary.form.getFieldValue("name"),
              dec: componentInstanceNonary.form.getFieldValue("dec"),
              configUid: componentInstanceNonary.form.getFieldValue("configurationModel"),
              PageUUID: componentInstanceNonary.form.getFieldValue("configurationPageUUID"),
              port: parseInt(componentInstanceNonary.form.getFieldValue("port")),
              version: parseInt(componentInstanceNonary.form.getFieldValue("version")),
              writecomm: componentInstanceNonary.form.getFieldValue("writecomm"),
              readcomm: componentInstanceNonary.form.getFieldValue("readcomm"),
              gatherNumber: parseInt(componentInstanceNonary.form.getFieldValue("gatherNumber")),
              snmpUserName: componentInstanceNonary.form.getFieldValue("snmpUserName"),
              snmpSecurityLevel: parseInt(componentInstanceNonary.form.getFieldValue("snmpSecurityLevel")),
              snmpAuthAlgorithm: parseInt(componentInstanceNonary.form.getFieldValue("snmpAuthAlgorithm")),
              snmpUserPassword: componentInstanceNonary.form.getFieldValue("snmpUserPassword"),
              snmpPrivacyAlgorithm: parseInt(componentInstanceNonary.form.getFieldValue("snmpPrivacyAlgorithm")),
              snmpPrivacyPassword: componentInstanceNonary.form.getFieldValue("snmpPrivacyPassword")
            }
          };
          snmpApi.snmpmodeledit(uuidRecordSecondary).then(componentInstanceNonary.afterLogin);
        }
      });
    },
    afterLogin: function(this: any, responseSeptenary?: any) {
      this.logging = false;
      responseSeptenary.data.code == 200 ? this.$message.success(this.$t("dataModel.editSuccess"), 3) : this.$message.error(this.$t("dataModel.editFailed"), 3);
      this.messageShowLoad = false;
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/SnmpModel");
    },
    handleSelectChange: function(this: any, fieldValueOctonary?: any) {
      this.version = parseInt(fieldValueOctonary);
    },
    deleteRecord: function(this: any) {
      var componentInstanceDenary = this;
      this.$confirm({
        content: componentInstanceDenary.$t("dataModel.deleteConfirm"),
        okText: componentInstanceDenary.$t("displayModel.ConfirmOk"),
        onOk: function(this: any) {
          if (componentInstanceDenary.selectDataTableUuid.length != 0) {
            componentInstanceDenary.messageShowLoad = true;
            var muidRecordQuaternary: Record<string, any> = {
              muid: componentInstanceDenary.$route.params.uid,
              uuid: componentInstanceDenary.selectDataTableUuid
            };
            snmpApi.snmpmodeldeletemibs(muidRecordQuaternary).then(function(this: any, responseOctonary?: any) {
              if (responseOctonary.data.code == 0) {
                componentInstanceDenary.$message.success(componentInstanceDenary.$t("dataModel.deleteSuccess"));
                for (var handleAction = function(this: any, fieldValueNonary?: any) {
                    componentInstanceDenary.dataSource = componentInstanceDenary.dataSource.filter(function(this: any, entryItemOctonary?: any) {
                      return entryItemOctonary.uuid !== componentInstanceDenary.selectDataTableUuid[fieldValueNonary];
                    });
                    componentInstanceDenary.selectedRows = componentInstanceDenary.selectedRows.filter(function(this: any, entryItemNonary?: any) {
                      return entryItemNonary.uuid !== componentInstanceDenary.selectDataTableUuid[fieldValueNonary];
                    });
                  }, numericValueDenary = 0; numericValueDenary < componentInstanceDenary.selectDataTableUuid.length; numericValueDenary++) handleAction(numericValueDenary);
                componentInstanceDenary.selectDataTableUuid = [];
              } else componentInstanceDenary.$message.error(componentInstanceDenary.$t("dataModel.deleteFailed"));
              componentInstanceDenary.messageShowLoad = false;
            });
          }
        },
        cancelText: componentInstanceDenary.$t("displayModel.ConfirmCancel"),
        onCancel: function(this: any) {}
      });
    },
    alarmCharge: function(this: any, fieldValueDenary?: any) {
      this.alarmStatus = parseInt(fieldValueDenary);
      var componentInstanceAuxiliary = this;
      this.$nextTick(function(this: any) {
        componentInstanceAuxiliary.EditForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function(this: any, fieldValueAuxiliary?: any) {
      this.recordStatus = parseInt(fieldValueAuxiliary);
    },
    backToList: function(this: any) {
      this.$router.push("/DeviceModel/SnmpModel");
    },
    chargeDataRecordType: function(this: any, fieldValueAlternate?: any) {
      this.DataRecordType = parseInt(fieldValueAlternate);
    }
  }
});
</script>
<style src="@/styles/views/protocol/SnmpDetail.css"></style>
