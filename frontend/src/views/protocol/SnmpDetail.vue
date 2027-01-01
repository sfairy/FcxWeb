<template>

<a-card v-if="1==defaultTabKey">
  <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
    <a-form ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
      <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
      </a-alert>
      <a-form-item :name="'name'" :rules="[{required:true,message:$t('dataModel.modelName'),whitespace:true}]" :label="$t('dataModel.modelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input v-model:value="form.model['name']" autocomplete="autocomplete" >
        </a-input>
      </a-form-item>
      <a-form-item :name="'dec'" :rules="[{required:true,message:$t('dataModel.modelDec'),whitespace:true}]" :label="$t('dataModel.modelDec')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-textarea v-model:value="form.model['dec']" autocomplete="autocomplete" >
        </a-textarea>
      </a-form-item>
      <a-form-item :name="'configurationModel'" :rules="[{required:false,message:$t('device.deviceConfigurationModelName')}]" :label="$t('device.deviceConfigurationModelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-model:value="form.model['configurationModel']"  @select="GetDisplayPage">
          <template :key="index" v-for="(item, index) in configurationModel">
            <a-select-option :value="item.uuid" >
              {{ item.name }}</a-select-option>
            </template>
          </a-select>
        </a-form-item>
        <a-form-item :name="'configurationPageUUID'" :rules="[{required:false,message:$t('device.deviceConfigurationPageName')}]" :label="$t('device.deviceConfigurationPageName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-select v-model:value="form.model['configurationPageUUID']" >
            <template :key="index" v-for="(item, index) in displayPageList">
              <a-select-option :value="item.value" >
                {{ item.label }}</a-select-option>
              </template>
            </a-select>
          </a-form-item>
          <a-form-item :name="'port'" :rules="[{required:true,message:$t('dataModel.Port'),whitespace:true,initialValue:162}]" :label="$t('dataModel.Port')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input v-model:value="form.model['port']" autocomplete="autocomplete" >
            </a-input>
          </a-form-item>
          <a-form-item :name="'gatherNumber'" :rules="[{required:true,message:$t('dataModel.gatherNumber'),whitespace:true}]" :label="$t('dataModel.gatherNumber')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input v-model:value="form.model['gatherNumber']" autocomplete="autocomplete" >
            </a-input>
          </a-form-item>
          <a-form-item :name="'version'" :rules="[{required:true,message:$t('dataModel.snmpVersion'),whitespace:true}]" :label="$t('dataModel.snmpVersion')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select v-model:value="form.model['version']" autocomplete="autocomplete"  @change="handleSelectChange">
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
                    <a-form-item :name="'writecomm'" :rules="[{required:true,message:$t('dataModel.snmpWriteComm'),whitespace:true}]" :label="$t('dataModel.snmpWriteComm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input v-model:value="form.model['writecomm']" autocomplete="autocomplete" >
                      </a-input>
                    </a-form-item>
                    <a-form-item :name="'readcomm'" :rules="[{required:true,message:$t('dataModel.snmpReadComm'),whitespace:true}]" :label="$t('dataModel.snmpReadComm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input v-model:value="form.model['readcomm']" autocomplete="autocomplete" >
                      </a-input>
                    </a-form-item>
                  </div>
                </template>
                <template v-if="3===version">
                  <div>
                    <a-form-item :name="'snmpUserName'" :rules="[{required:true,message:$t('dataModel.snmpUserName'),whitespace:true}]" :label="$t('dataModel.snmpUserName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input-password v-model:value="form.model['snmpUserName']" autocomplete="autocomplete" >
                      </a-input-password>
                    </a-form-item>
                    <a-form-item :name="'snmpSecurityLevel'" :rules="[{required:true,message:$t('dataModel.snmpSecurityLevel'),whitespace:true}]" :label="$t('dataModel.snmpSecurityLevel')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-model:value="form.model['snmpSecurityLevel']" autocomplete="autocomplete" >
                        <a-select-option value="1">
                          {{ $t('dataModel.snmpLevelNoAuthNoPrivacy') }}</a-select-option>
                          <a-select-option value="2">
                            {{ $t('dataModel.snmpLevelAuthNoPrivacy') }}</a-select-option>
                            <a-select-option value="3">
                              {{ $t('dataModel.snmpLevelAuthPrivacy') }}</a-select-option>
                            </a-select>
                          </a-form-item>
                          <a-form-item :name="'snmpAuthAlgorithm'" :rules="[{required:true,message:$t('dataModel.snmpAuthAlgorithm'),whitespace:true}]" :label="$t('dataModel.snmpAuthAlgorithm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                            <a-select v-model:value="form.model['snmpAuthAlgorithm']" autocomplete="autocomplete" >
                              <a-select-option value="1">
                                MD5</a-select-option>
                                <a-select-option value="2">
                                  SHA</a-select-option>
                                </a-select>
                              </a-form-item>
                              <a-form-item :name="'snmpUserPassword'" :rules="[{required:true,message:$t('dataModel.snmpUserPassword'),whitespace:true}]" :label="$t('dataModel.snmpUserPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-input-password v-model:value="form.model['snmpUserPassword']" autocomplete="autocomplete" >
                                </a-input-password>
                              </a-form-item>
                              <a-form-item :name="'snmpPrivacyAlgorithm'" :rules="[{required:true,message:$t('dataModel.snmpPrivacyAlgorithm'),whitespace:true}]" :label="$t('dataModel.snmpPrivacyAlgorithm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-select v-model:value="form.model['snmpPrivacyAlgorithm']" autocomplete="autocomplete" >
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
                                      <a-form-item :name="'snmpPrivacyPassword'" :rules="[{required:true,message:$t('dataModel.snmpPrivacyPassword'),whitespace:true}]" :label="$t('dataModel.snmpPrivacyPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                        <a-input-password v-model:value="form.model['snmpPrivacyPassword']" autocomplete="autocomplete" >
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
                                        <AppIcon name="upload">
                                        </AppIcon>
                                        {{ $t('dataModel.importMib') }}</a-button>
                                      </a-upload>
                                      <a-upload name="file" :multiple="false" :action="importXML" :showUploadList="false" :beforeUpload="beforeUpload" @change="mibImportxml">
                                        <a-button type="primary">
                                          <AppIcon name="upload">
                                          </AppIcon>
                                          {{ $t('dataModel.importXML') }}</a-button>
                                        </a-upload>
                                        <a-button @click="saveMibData()">
                                          <AppIcon name="save">
                                          </AppIcon>
                                          {{ $t('dataModel.saveMib') }}</a-button>
                                          <a-button type="danger" :disabled="0==selectDataTableUuid.length" @click="deleteRecord">
                                            <AppIcon name="delete">
                                            </AppIcon>
                                            {{ $t('dataModel.delete') }}</a-button>
                                            <a-button @click="backToList">
                                              <AppIcon name="backward">
                                              </AppIcon>
                                              {{ $t('dataModel.modbusModel.Back') }}</a-button>
                                              <a-button type="link">
                                                <a href="http://www.ismctl.com/ism/templete.zip">
                                                  {{ $t('dataModel.SnmpTempleteFile') }}</a>
                                                </a-button>
                                              </a-space>
                                              <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                <a-table class="ant-table-tbody" rowKey="oidPath" :pagination="pagination" :row-selection="rowSelection" :columns="columns" :data-source="dataSource">
                                                  <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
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
                                                          <AppIcon :style="{color:slotScope?'#108ee9':void 0}" name="search">
                                                          </AppIcon>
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
                                                                      <AppIcon name="edit">
                                                                      </AppIcon>
                                                                      {{ $t('dataModel.edit') }}</a>
                                                                    </span>
                                                                  </div>
                                                                </template>
                                                              </a-table>
                                                              <a-drawer :title="$t('dataModel.EditDataModel')" :width="720" :open="editVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                                                <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                                  <a-form ref="__form_ref_EditForm" :model="EditForm.model"  layout="vertical">
                                                                    <a-row :gutter="16">
                                                                      <a-col :span="12">
                                                                        <a-form-item :name="'name'" :rules="[{required:true,message:$t('dataModel.editData.dataName')}]" :label="$t('dataModel.editData.dataName')">
                                                                          <a-input v-model:value="EditForm.model['name']" >
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                      <a-col :span="12">
                                                                        <a-form-item :name="'oid'" :rules="[{required:true,message:$t('dataModel.editData.OID')}]" :label="$t('dataModel.editData.OID')">
                                                                          <a-input v-model:value="EditForm.model['oid']" >
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                    </a-row>
                                                                    <a-row :gutter="16">
                                                                      <a-col :span="12">
                                                                        <a-form-item :name="'dataType'" :rules="[{required:true,message:$t('dataModel.editData.dataType')}]" :label="$t('dataModel.editData.dataType')">
                                                                          <a-select v-model:value="EditForm.model['dataType']" autocomplete="autocomplete" >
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
                                                                                          <a-form-item :name="'dataAuth'" :rules="[{required:true,message:$t('dataModel.editData.dataAuth')}]" :label="$t('dataModel.editData.dataAuth')">
                                                                                            <a-select v-model:value="EditForm.model['dataAuth']" autocomplete="autocomplete" >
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
                                                                                                    <a-form-item :name="'ConversionExpression'" :rules="[{required:false,message:$t('dataModel.modbusModel.ConversionExpression')}]" :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                                                      <a-tooltip placement="top">
                                                                                                        <template #title>
                                                                                                          <span>
                                                                                                            {{ $t('dataModel.modbusModel.ConversionExpressionTips') }}</span>
                                                                                                          </template>
                                                                                                          <a-input v-model:value="EditForm.model['ConversionExpression']" autocomplete="autocomplete" >
                                                                                                          </a-input>
                                                                                                        </a-tooltip>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                    <a-col :span="12">
                                                                                                      <a-form-item :name="'dataUnit'" :rules="[{required:false,message:$t('dataModel.editData.dataUnit')}]" :label="$t('dataModel.editData.dataUnit')">
                                                                                                        <a-input v-model:value="EditForm.model['dataUnit']" autocomplete="autocomplete" >
                                                                                                        </a-input>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                    <a-col :span="12">
                                                                                                      <a-form-item :name="'dataAlarm'" :rules="[{required:true,message:$t('dataModel.editData.dataAlarm')}]" :label="$t('dataModel.editData.dataAlarm')">
                                                                                                        <a-tooltip placement="top">
                                                                                                          <template #title>
                                                                                                            <span>
                                                                                                              {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                                                                            </template>
                                                                                                            <a-select v-model:value="EditForm.model['dataAlarm']" autocomplete="autocomplete"  @change="alarmCharge">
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
                                                                                                                <a-form-item :name="'AlarmLevel'" :rules="[{required:true,message:$t('dataModel.AlarmLevel')}]" :label="$t('dataModel.AlarmLevel')">
                                                                                                                  <a-select v-model:value="EditForm.model['AlarmLevel']" autocomplete="autocomplete" >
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
                                                                                                                          <a-form-item :name="'AlarmMessage'" :rules="[{required:true,message:$t('dataModel.editData.AlarmMessage')}]" :label="$t('dataModel.editData.AlarmMessage')">
                                                                                                                            <a-input v-model:value="EditForm.model['AlarmMessage']" autocomplete="autocomplete" >
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                        <a-col :span="12">
                                                                                                                          <a-form-item :name="'AlarmClearMessage'" :rules="[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]" :label="$t('dataModel.editData.AlarmClearMessage')">
                                                                                                                            <a-input v-model:value="EditForm.model['AlarmClearMessage']" autocomplete="autocomplete" >
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </div>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                      <div>
                                                                                                                        <a-col :span="12">
                                                                                                                          <a-form-item :name="'dataRecord'" :rules="[{required:true,message:$t('dataModel.editData.dataRecord')}]" :label="$t('dataModel.editData.dataRecord')">
                                                                                                                            <a-select v-model:value="EditForm.model['dataRecord']" autocomplete="autocomplete"  @change="recordCharge">
                                                                                                                              <a-select-option value="1" selectd="">
                                                                                                                                {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                                                <a-select-option value="0">
                                                                                                                                  {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                                                </a-select>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                            <template v-if="recordStatus">
                                                                                                                              <a-col :span="12">
                                                                                                                                <a-form-item :name="'dataRecordType'" :rules="[{required:true,message:$t('dataModel.dataRecordType')}]" :label="$t('dataModel.dataRecordType')">
                                                                                                                                  <a-select v-model:value="EditForm.model['dataRecordType']" autocomplete="autocomplete"  @change="chargeDataRecordType">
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
                                                                                                                                        <a-form-item :name="'dataRecordChargeValue'" :rules="[{required:true,message:$t('dataModel.dataRecordChargeValue')}]" :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                                                          <a-input v-model:value="EditForm.model['dataRecordChargeValue']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                                                                                          </a-input>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-col>
                                                                                                                                    </template>
                                                                                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                                                      <a-col :span="12">
                                                                                                                                        <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                                          <a-input-number v-model:value="EditForm.model['dataRecordTime']" style="width: 100%" :min="1" autocomplete="autocomplete" >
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as snmpApi from "@/api/services/SnmpApi";
import * as routes from "@/constants/Routes";
import * as uuidGenerator from "@/utils/modules/UuidGenerator";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SnmpModelImport" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var itemList: DynamicValue[] = [];
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const __form_ref_EditForm = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const pagination = __ref(undefined);
const DataRecordType = __ref(undefined);
const configurationModel = __ref(undefined);
const displayPageList = __ref(undefined);
const searchText = __ref(undefined);
const searchInput = __ref(undefined);
const searchedColumn = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const selectDataTableUuid = __ref(undefined);
const rowSelection = __ref(undefined);
const editVisible = __ref(undefined);
const error = __ref(undefined);
const editingKey = __ref(undefined);
const importUrl = __ref(undefined);
const importXML = __ref(undefined);
const defaultTabKey = __ref(undefined);
const messageShowLoad = __ref(undefined);
const version = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const selectedRows = __ref(undefined);
const value = __ref(undefined);
const desc = __computed(function () {
  return __vm.$t("pageDesc");
});
function refreshRouteData() {
  __vm.defaultTabKey = __vm.$route.params.tab;
  __vm.defaultTabKey == 1 ? __vm.getSingleModelDetail() : __vm.getAllMibs();
}
function beforeUpload() {
  __message.loading({
    content: __vm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    duration: 0
  });
}
function getConfigurationModel() {
  __vm.configurationModel = [];
  var componentInstanceSecondary = __vm;
  displayModelApi.displayModelList({
    DisplayType: 1
  }).then(function (response?: DynamicValue) {
    var resultRecord: DynamicValue = {};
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
}
function GetDisplayPage(currentValue) {
  var muidRecord: Record<string, DynamicValue> = {
      muid: currentValue
    },
    componentInstanceTertiary = __vm;
  displayModelApi.getDisplayModelLayerData(muidRecord).then(function (responseSecondary?: DynamicValue) {
    if (componentInstanceTertiary.displayPageList = [], responseSecondary.data.code == 0) {
      var layerValue = responseSecondary.data.layer;
      if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
        var resultRecordSecondary: DynamicValue = {};
        resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
        resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
        resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
        resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
        componentInstanceTertiary.displayPageList.push(resultRecordSecondary);
      }
    }
  });
}
function handleSearch(fieldValue, entryValue, dataValue) {
  entryValue();
  __vm.searchText = fieldValue[0];
  __vm.searchedColumn = dataValue;
}
function handleReset(optionValue) {
  optionValue();
  __vm.searchText = "";
}
function findDataTableSelectIndex(inputValue) {
  for (var numericValueTertiary = 0; numericValueTertiary < __vm.selectDataTableUuid.length; numericValueTertiary++) if (__vm.selectDataTableUuid[numericValueTertiary] == inputValue) return numericValueTertiary;
  return -1;
}
function onDataTableSelect(recordData, resultValue, selectedValue) {
  if (resultValue) __vm.selectDataTableUuid.push(recordData.uuid);else {
    var findDataTableSelectIndexValue = __vm.findDataTableSelectIndex(recordData.uuid);
    -1 != findDataTableSelectIndexValue && __vm.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
  }
}
function onDataTableSelectAll(cellValue, lengthValue, lengthValueSecondary) {
  if (cellValue) for (var numericValueQuaternary = 0; numericValueQuaternary < lengthValue.length; numericValueQuaternary++) {
    -1 == __vm.findDataTableSelectIndex(lengthValue[numericValueQuaternary].uuid) && __vm.selectDataTableUuid.push(lengthValue[numericValueQuaternary].uuid);
  } else for (var numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) {
    var findDataTableSelectIndexValueSecondary = __vm.findDataTableSelectIndex(lengthValueSecondary[numericValueQuinary].uuid);
    -1 != findDataTableSelectIndexValueSecondary && __vm.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
  }
}
function onClose() {
  __vm.editVisible = false;
  __vm.messageShowLoad = false;
}
function getAllMibs() {
  var muidRecordSecondary: Record<string, DynamicValue> = {
    muid: __vm.$route.params.uid,
    type: 1
  };
  __vm.dataSource = [];
  var componentInstanceQuaternary = __vm;
  __vm.messageShowLoad = true;
  snmpApi.snmpmodelgetmibs(muidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
    if (componentInstanceQuaternary.messageShowLoad = false, responseTertiary.data.mibs.length > 0) {
      for (var resultRecordTertiary: DynamicValue = {}, numericValueSenary = 0; numericValueSenary < responseTertiary.data.mibs.length; numericValueSenary++) {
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
      componentInstanceQuaternary.cacheData = componentInstanceQuaternary.dataSource.map(function (entryItemSecondary?: DynamicValue) {
        return mergeRecords({}, entryItemSecondary);
      });
    }
  });
}
function handleChange(rowValue, payloadValue, fieldValueSecondary) {
  var computedValue = toArray(__vm.dataSource),
    memberValue = computedValue.filter(function (entryItemTertiary?: DynamicValue) {
      return payloadValue === entryItemTertiary.key;
    })[0];
  memberValue && (memberValue[fieldValueSecondary] = rowValue, __vm.dataSource = computedValue);
}
function selectChange(fieldValueTertiary, fieldValueQuaternary, fieldValueQuinary) {
  var computedValueSecondary = toArray(__vm.dataSource),
    memberValueSecondary = computedValueSecondary.filter(function (entryItemQuaternary?: DynamicValue) {
      return fieldValueQuaternary === entryItemQuaternary.key;
    })[0];
  memberValueSecondary && (memberValueSecondary[fieldValueQuinary] = fieldValueTertiary, __vm.dataSource = computedValueSecondary);
}
function edit(recordItem) {
  var componentInstanceQuinary = __vm;
  __vm.messageShowLoad = true;
  __vm.editingKey = recordItem.uuid;
  __vm.alarmStatus = parseInt(recordItem.alarm);
  __vm.recordStatus = parseInt(recordItem.record);
  __vm.ShowRegisterLoading = true;
  __vm.DataRecordType = recordItem.RecordType ? recordItem.RecordType : 0;
  recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
  setTimeout(function () {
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
  __vm.editVisible = true;
}
function save() {
  var componentInstanceSenary = __vm;
  __vm.EditForm.validateFields(function (fieldValueSenary?: DynamicValue) {
    if (!fieldValueSenary) {
      componentInstanceSenary.messageShowLoad = true;
      var muidRecordTertiary: Record<string, DynamicValue> = {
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
      snmpApi.modelDataEdit(muidRecordTertiary).then(function (responseQuaternary?: DynamicValue) {
        if (responseQuaternary.data.code == 0) {
          var computedValueTertiary = toArray(localValue.dataSource),
            memberValueTertiary = computedValueTertiary.filter(function (entryItemQuinary?: DynamicValue) {
              return localValue.editingKey === entryItemQuinary.uuid;
            })[0];
          memberValueTertiary && (memberValueTertiary.oidName = localValue.EditForm.getFieldValue("name"), memberValueTertiary.oidPath = localValue.EditForm.getFieldValue("oid"), memberValueTertiary.oidAuth = localValue.EditForm.getFieldValue("dataAuth"), memberValueTertiary.oidType = localValue.EditForm.getFieldValue("dataType"), memberValueTertiary.dataUnit = localValue.EditForm.getFieldValue("dataUnit"), memberValueTertiary.alarm = parseInt(localValue.EditForm.getFieldValue("dataAlarm")), memberValueTertiary.conversionExpression = localValue.EditForm.getFieldValue("ConversionExpression"), memberValueTertiary.alarmLevel = parseInt(localValue.EditForm.getFieldValue("AlarmLevel")), memberValueTertiary.AlarmMessage = localValue.EditForm.getFieldValue("AlarmMessage"), memberValueTertiary.AlarmClearMessage = localValue.EditForm.getFieldValue("AlarmClearMessage"), memberValueTertiary.record = parseInt(localValue.EditForm.getFieldValue("dataRecord")), memberValueTertiary.recordInterval = parseInt(localValue.EditForm.getFieldValue("dataRecordTime")), memberValueTertiary.RecordType = parseInt(localValue.EditForm.getFieldValue("dataRecordType")), memberValueTertiary.RecordDataCharge = localValue.EditForm.getFieldValue("dataRecordChargeValue") ? localValue.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.dataSource = computedValueTertiary);
          __message.success(localValue.$t("dataModel.saveSuccess"));
          localValue.editVisible = false;
        } else __message.error(localValue.$t("dataModel.saveFailed"));
        localValue.messageShowLoad = false;
      }).finally(function () {
        localValue.messageShowLoad = false;
      });
    }
  });
}
function saveMibData() {
  var itemListSecondary: DynamicValue[] = [];
  __vm.messageShowLoad = true;
  for (var numericValueSeptenary = 0; numericValueSeptenary < __vm.dataSource.length; numericValueSeptenary++) {
    var resultRecordQuaternary: DynamicValue = {};
    resultRecordQuaternary.muid = __vm.$route.params.uid;
    resultRecordQuaternary.name = __vm.dataSource[numericValueSeptenary].oidName;
    resultRecordQuaternary.oid = __vm.dataSource[numericValueSeptenary].oidPath;
    "" == __vm.dataSource[numericValueSeptenary].uuid || void 0 === __vm.dataSource[numericValueSeptenary].uuid ? resultRecordQuaternary.uuid = (uuidGenerator.generateUuid as DynamicValue).v1() : resultRecordQuaternary.uuid = __vm.dataSource[numericValueSeptenary].uuid;
    resultRecordQuaternary.auth = __vm.dataSource[numericValueSeptenary].oidAuth;
    resultRecordQuaternary.type = __vm.dataSource[numericValueSeptenary].oidType;
    resultRecordQuaternary.conversionExpression = void 0 !== __vm.dataSource[numericValueSeptenary].conversionExpression ? __vm.dataSource[numericValueSeptenary].conversionExpression : "";
    resultRecordQuaternary.alarmLevel = void 0 !== __vm.dataSource[numericValueSeptenary].alarmLevel ? __vm.dataSource[numericValueSeptenary].alarmLevel : 0;
    resultRecordQuaternary.AlarmClearMessage = void 0 !== __vm.dataSource[numericValueSeptenary].AlarmClearMessage ? __vm.dataSource[numericValueSeptenary].AlarmClearMessage : "";
    resultRecordQuaternary.AlarmMessage = void 0 !== __vm.dataSource[numericValueSeptenary].AlarmMessage ? __vm.dataSource[numericValueSeptenary].AlarmMessage : "";
    resultRecordQuaternary.alarm = void 0 !== __vm.dataSource[numericValueSeptenary].alarm ? parseInt(__vm.dataSource[numericValueSeptenary].alarm) : 0;
    resultRecordQuaternary.record = void 0 !== __vm.dataSource[numericValueSeptenary].record ? parseInt(__vm.dataSource[numericValueSeptenary].record) : 0;
    resultRecordQuaternary.recordInterval = void 0 !== __vm.dataSource[numericValueSeptenary].recordInterval ? parseInt(__vm.dataSource[numericValueSeptenary].recordInterval) : 0;
    resultRecordQuaternary.RecordType = void 0 !== __vm.dataSource[numericValueSeptenary].RecordType ? __vm.dataSource[numericValueSeptenary].RecordType : 0;
    resultRecordQuaternary.RecordDataCharge = void 0 !== __vm.dataSource[numericValueSeptenary].RecordDataCharge ? __vm.dataSource[numericValueSeptenary].RecordDataCharge : "";
    itemListSecondary.push(resultRecordQuaternary);
    resultRecordQuaternary = {};
  }
  var componentInstanceSeptenary = __vm;
  snmpApi.snmpmodelsavemib(itemListSecondary).then(function (responseQuinary?: DynamicValue) {
    responseQuinary.data.code == 0 ? (__message.success(componentInstanceSeptenary.$t("dataModel.saveSuccess")), componentInstanceSeptenary.getAllMibs()) : __message.error(componentInstanceSeptenary.$t("dataModel.saveFailed"));
    componentInstanceSeptenary.messageShowLoad = false;
  }).catch(function () {
    componentInstanceSeptenary.messageShowLoad = false;
    __message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
  });
}
function mibImport(fileValue) {
  if (__vm.dataSource = [], __vm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    if (__message.destroy(), responseValue.Code == 0) {
      var resultRecordQuinary: DynamicValue = {};
      if (null != responseValue.Nodes) {
        __message.success("".concat(fileValue.file.name, " ") + __vm.$t("dataModel.parseSuccess"));
        for (var numericValueOctonary = 0; numericValueOctonary < responseValue.Nodes.length; numericValueOctonary++) "Unknown" != responseValue.Nodes[numericValueOctonary].Access && null != responseValue.Nodes[numericValueOctonary].Oid && (resultRecordQuinary.key = numericValueOctonary.toString(), resultRecordQuinary.oidName = responseValue.Nodes[numericValueOctonary].Name, resultRecordQuinary.oidPath = responseValue.Nodes[numericValueOctonary].Oid.join(".") + ".0", null == responseValue.Nodes[numericValueOctonary].Type ? resultRecordQuinary.oidType = responseValue.Nodes[numericValueOctonary].Decl : resultRecordQuinary.oidType = responseValue.Nodes[numericValueOctonary].Type.BaseType, resultRecordQuinary.oidAuth = responseValue.Nodes[numericValueOctonary].Access, resultRecordQuinary.uuid = "", resultRecordQuinary.dataAlarm = 0, resultRecordQuinary.dataRecord = 0, resultRecordQuinary.dataRecordTime = 0, __vm.dataSource.push(resultRecordQuinary), resultRecordQuinary = {});
        __vm.cacheData = __vm.dataSource.map(function (entryItemSenary?: DynamicValue) {
          return mergeRecords({}, entryItemSenary);
        });
      } else __message.error("".concat(fileValue.file.name, " ") + __vm.$t("dataModel.parseFailed"));
    } else __message.error("".concat(fileValue.file.name, " ") + __vm.$t("dataModel.parseFailed"));
  }
  __vm.messageShowLoad = false;
}
function mibImportxml(fileValueSecondary) {
  if (__vm.dataSource = [], __vm.messageShowLoad = true, "done" === fileValueSecondary.file.status) {
    var responseValueSecondary = fileValueSecondary.file.response;
    if (__message.destroy(), responseValueSecondary.Code == 0) {
      var resultRecordSenary: DynamicValue = {};
      try {
        if (null != responseValueSecondary.Nodes && null != responseValueSecondary.Nodes.Instances) {
          __message.success("".concat(fileValueSecondary.file.name, " ") + __vm.$t("dataModel.parseSuccess"));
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
            __vm.dataSource.push(resultRecordSenary);
            resultRecordSenary = {};
          }
          __vm.cacheData = __vm.dataSource.map(function (entryItemSeptenary?: DynamicValue) {
            return mergeRecords({}, entryItemSeptenary);
          });
        } else __message.error("".concat(fileValueSecondary.file.name, " ") + __vm.$t("dataModel.parseFailed"));
      } catch (currentValueSecondary: DynamicValue) {
        __message.error("".concat(fileValueSecondary.file.name, " ") + __vm.$t("dataModel.parseFailed"));
      }
    } else __message.error("".concat(fileValueSecondary.file.name, " ") + __vm.$t("dataModel.parseFailed"));
  }
  __vm.messageShowLoad = false;
}
function getSingleModelDetail() {
  var componentInstanceOctonary = __vm,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: __vm.$route.params.uid
    };
  __vm.messageShowLoad = true;
  snmpApi.snmpmodelget(uuidRecord).then(function (responseSenary?: DynamicValue) {
    componentInstanceOctonary.version = responseSenary.data.data.version;
    componentInstanceOctonary.GetDisplayPage(responseSenary.data.data.configUid);
    __nextTick(function () {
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
}
function onSubmit(event) {
  var componentInstanceNonary = __vm;
  event.preventDefault();
  __vm.form.validateFields(function (fieldValueSeptenary?: DynamicValue) {
    if (!fieldValueSeptenary) {
      componentInstanceNonary.logging = true;
      componentInstanceNonary.messageShowLoad = true;
      var uuidRecordSecondary: Record<string, DynamicValue> = {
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
}
function afterLogin(responseSeptenary) {
  __vm.logging = false;
  responseSeptenary.data.code == 200 ? __message.success(__vm.$t("dataModel.editSuccess"), 3) : __message.error(__vm.$t("dataModel.editFailed"), 3);
  __vm.messageShowLoad = false;
}
function onBlackCLK() {
  __vm.$router.push("/DeviceModel/SnmpModel");
}
function handleSelectChange(fieldValueOctonary) {
  __vm.version = parseInt(fieldValueOctonary);
}
function deleteRecord() {
  var componentInstanceDenary = __vm;
  __confirm({
    content: componentInstanceDenary.$t("dataModel.deleteConfirm"),
    okText: componentInstanceDenary.$t("displayModel.ConfirmOk"),
    onOk: function () {
      if (componentInstanceDenary.selectDataTableUuid.length != 0) {
        componentInstanceDenary.messageShowLoad = true;
        var muidRecordQuaternary: Record<string, DynamicValue> = {
          muid: componentInstanceDenary.$route.params.uid,
          uuid: componentInstanceDenary.selectDataTableUuid
        };
        snmpApi.snmpmodeldeletemibs(muidRecordQuaternary).then(function (responseOctonary?: DynamicValue) {
          if (responseOctonary.data.code == 0) {
            __message.success(componentInstanceDenary.$t("dataModel.deleteSuccess"));
            for (var handleAction = function (fieldValueNonary?: DynamicValue) {
                componentInstanceDenary.dataSource = componentInstanceDenary.dataSource.filter(function (entryItemOctonary?: DynamicValue) {
                  return entryItemOctonary.uuid !== componentInstanceDenary.selectDataTableUuid[fieldValueNonary];
                });
                componentInstanceDenary.selectedRows = componentInstanceDenary.selectedRows.filter(function (entryItemNonary?: DynamicValue) {
                  return entryItemNonary.uuid !== componentInstanceDenary.selectDataTableUuid[fieldValueNonary];
                });
              }, numericValueDenary = 0; numericValueDenary < componentInstanceDenary.selectDataTableUuid.length; numericValueDenary++) handleAction(numericValueDenary);
            componentInstanceDenary.selectDataTableUuid = [];
          } else __message.error(componentInstanceDenary.$t("dataModel.deleteFailed"));
          componentInstanceDenary.messageShowLoad = false;
        });
      }
    },
    cancelText: componentInstanceDenary.$t("displayModel.ConfirmCancel"),
    onCancel: function () {}
  });
}
function alarmCharge(fieldValueDenary) {
  __vm.alarmStatus = parseInt(fieldValueDenary);
  var componentInstanceAuxiliary = __vm;
  __nextTick(function () {
    componentInstanceAuxiliary.EditForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function recordCharge(fieldValueAuxiliary) {
  __vm.recordStatus = parseInt(fieldValueAuxiliary);
}
function backToList() {
  __vm.$router.push("/DeviceModel/SnmpModel");
}
function chargeDataRecordType(fieldValueAlternate) {
  __vm.DataRecordType = parseInt(fieldValueAlternate);
}
const __state: Record<string, DynamicValue> = {
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get configurationModel() {return configurationModel.value;},
  set configurationModel(v: DynamicValue) {configurationModel.value = v;},
  get displayPageList() {return displayPageList.value;},
  set displayPageList(v: DynamicValue) {displayPageList.value = v;},
  get searchText() {return searchText.value;},
  set searchText(v: DynamicValue) {searchText.value = v;},
  get searchInput() {return searchInput.value;},
  set searchInput(v: DynamicValue) {searchInput.value = v;},
  get searchedColumn() {return searchedColumn.value;},
  set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get selectDataTableUuid() {return selectDataTableUuid.value;},
  set selectDataTableUuid(v: DynamicValue) {selectDataTableUuid.value = v;},
  get rowSelection() {return rowSelection.value;},
  set rowSelection(v: DynamicValue) {rowSelection.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get editingKey() {return editingKey.value;},
  set editingKey(v: DynamicValue) {editingKey.value = v;},
  get importUrl() {return importUrl.value;},
  set importUrl(v: DynamicValue) {importUrl.value = v;},
  get importXML() {return importXML.value;},
  set importXML(v: DynamicValue) {importXML.value = v;},
  get defaultTabKey() {return defaultTabKey.value;},
  set defaultTabKey(v: DynamicValue) {defaultTabKey.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get version() {return version.value;},
  set version(v: DynamicValue) {version.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get value() {return value.value;},
  set value(v: DynamicValue) {value.value = v;},
  get form() {return form;},
  get EditForm() {return EditForm;},
  get desc() {return desc.value;},
  refreshRouteData: refreshRouteData,
  beforeUpload: beforeUpload,
  getConfigurationModel: getConfigurationModel,
  GetDisplayPage: GetDisplayPage,
  handleSearch: handleSearch,
  handleReset: handleReset,
  findDataTableSelectIndex: findDataTableSelectIndex,
  onDataTableSelect: onDataTableSelect,
  onDataTableSelectAll: onDataTableSelectAll,
  onClose: onClose,
  getAllMibs: getAllMibs,
  handleChange: handleChange,
  selectChange: selectChange,
  edit: edit,
  save: save,
  saveMibData: saveMibData,
  mibImport: mibImport,
  mibImportxml: mibImportxml,
  getSingleModelDetail: getSingleModelDetail,
  onSubmit: onSubmit,
  afterLogin: afterLogin,
  onBlackCLK: onBlackCLK,
  handleSelectChange: handleSelectChange,
  deleteRecord: deleteRecord,
  alarmCharge: alarmCharge,
  recordCharge: recordCharge,
  backToList: backToList,
  chargeDataRecordType: chargeDataRecordType
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
__vm.cacheData = itemList.map(function (entryItem?: DynamicValue) {
  return mergeRecords({}, entryItem);
});
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
DataRecordType.value = 0;
configurationModel.value = [];
displayPageList.value = [];
searchText.value = "";
searchInput.value = null;
searchedColumn.value = "";
alarmStatus.value = 0;
recordStatus.value = 0;
selectDataTableUuid.value = [];
rowSelection.value = {
  onSelect: __vm.onDataTableSelect,
  onSelectAll: __vm.onDataTableSelectAll
};
editVisible.value = false;
error.value = "";
editingKey.value = "";
importUrl.value = routes.IMPORTMIB;
importXML.value = routes.IMPORTMIBXML;
defaultTabKey.value = 1;
messageShowLoad.value = false;
version.value = 1;
columns.value = [{
  slotName: __vm.$t("dataModel.oidName"),
  scopedSlots: {
    filterDropdown: "filterDropdown",
    filterIcon: "filterIcon",
    customRender: "oidName",
    title: __vm.$t("dataModel.oidName")
  },
  width: "20%",
  dataIndex: "oidName",
  onFilter: function (toLowerCaseValue?: DynamicValue, oidNameValue?: DynamicValue) {
    return oidNameValue.oidName.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
  },
  onFilterDropdownVisibleChange: function (itemValue?: DynamicValue) {
    itemValue && setTimeout(function () {
      componentInstance.searchInput.focus();
    }, 0);
  }
}, {
  slotName: __vm.$t("dataModel.oidPath"),
  scopedSlots: {
    customRender: "oidPath",
    title: __vm.$t("dataModel.oidPath")
  },
  width: "25%",
  dataIndex: "oidPath"
}, {
  slotName: __vm.$t("dataModel.oidType"),
  scopedSlots: {
    customRender: "oidType",
    title: __vm.$t("dataModel.oidType")
  },
  width: "10%",
  dataIndex: "oidType"
}, {
  slotName: __vm.$t("dataModel.oidAuth"),
  scopedSlots: {
    customRender: "oidAuth",
    title: __vm.$t("dataModel.oidAuth")
  },
  width: "10%",
  dataIndex: "oidAuth"
}, {
  slotName: __vm.$t("dataModel.DataUnit"),
  scopedSlots: {
    customRender: "dataUnit",
    title: __vm.$t("dataModel.DataUnit")
  },
  width: "10%",
  dataIndex: "dataUnit"
}, {
  title: __vm.$t("dataModel.modelTableOpt"),
  width: "15%",
  scopedSlots: {
    customRender: "action"
  }
}];
dataSource.value = itemList;
selectedRows.value = [];
value.value = 1;
(EditForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "dataRecordType": '0' });
__onMounted(function () {
  __vm.getConfigurationModel();
  __vm.refreshRouteData();
});
__onActivated(function () {
  __vm._hasBeenActivated && __vm.refreshRouteData();
  __vm._hasBeenActivated = true;
});
defineExpose(__vm);</script>
<style src="@/styles/views/protocol/SnmpDetail.css"></style>
