<template>

<a-card class="view-snmp-detail" v-if="1==defaultTabKey">
  <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
    <a-form ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
      <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
                                  <a-form-item class="u-margin-top-24px" :wrapperCol="{span:10,offset:7}">
                                    <a-button type="primary" htmlType="submit">
                                      {{ $t('dataModel.edit') }}</a-button>
                                      <a-button class="u-margin-left-8px" @click="onBlackCLK()">
                                        {{ $t('dataModel.back') }}</a-button>
                                      </a-form-item>
                                    </a-form>
                                  </a-spin>
                                </a-card>
                                <a-card class="view-snmp-detail" v-else-if="2==defaultTabKey">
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
                                                <a href="http://www.fcxweb.com/fcxweb/templete.zip">
                                                  {{ $t('dataModel.SnmpTempleteFile') }}</a>
                                                </a-button>
                                              </a-space>
                                              <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                                                <a-table class="ant-table-tbody" rowKey="oidPath" :pagination="pagination" :row-selection="rowSelection" :columns="columns" :data-source="dataSource">
                                                  <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                                    <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                                                      <div class="u-padding-8px">
                                                        <a-input class="u-width-188px-margin-bottom-8px-display-block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                                                        </a-input>
                                                        <a-button class="u-width-90px-margin-right-8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                                                          {{ $t('readData.Search') }}</a-button>
                                                          <a-button class="u-width-90px" size="small" @click="handleReset(clearFilters)">
                                                            {{ $t('readData.Reset') }}</a-button>
                                                          </div>
                                                        </template>
                                                        <template #filterIcon="filtered">
                                                          <AppIcon :class="{'is-active-color':filtered}" name="search">
                                                          </AppIcon>
                                                        </template>
                                                        <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;customRender&quot;) || column.key === &quot;customRender&quot; || column.dataIndex === &quot;customRender&quot; || column.slotName === &quot;customRender&quot;">
                                                          <template v-if="searchText&amp;&amp;searchedColumn===column.dataIndex">
                                                            <span>
                                                              <template v-for="(item, index) in text.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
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
                                                                {{ text }}</template>
                                                                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                                                <div class="editable-row-operations">
                                                                  <span>
                                                                    <a @click="edit(record)">
                                                                      <AppIcon name="edit">
                                                                      </AppIcon>
                                                                      {{ $t('dataModel.edit') }}</a>
                                                                    </span>
                                                                  </div>
                                                                          </template>
                                                        </template>
                                                              
                                                              </a-table>
                                                              <a-drawer :title="$t('dataModel.EditDataModel')" :width="720" :open="editVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
                                                                <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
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
                                                                                                                                          <a-input class="u-width-100pct" v-model:value="EditForm.model['dataRecordChargeValue']" :min="1" autocomplete="autocomplete" >
                                                                                                                                          </a-input>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-col>
                                                                                                                                    </template>
                                                                                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                                                      <a-col :span="12">
                                                                                                                                        <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                                          <a-input-number class="u-width-100pct" v-model:value="EditForm.model['dataRecordTime']" :min="1" autocomplete="autocomplete" >
                                                                                                                                          </a-input-number>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-col>
                                                                                                                                    </template>
                                                                                                                                  </div>
                                                                                                                                </template>
                                                                                                                              </a-row>
                                                                                                                            </a-form>
                                                                                                                          </a-spin>
                                                                                                                          <div class="drawer-footer-bar">
                                                                                                                            <a-button class="u-margin-right-8px" type="primary" @click="save()">
                                                                                                                              {{ $t('device.EditButton') }}</a-button>
                                                                                                                              <a-button @click="onClose">
                                                                                                                                {{ $t('device.CancelButton') }}</a-button>
                                                                                                                              </div>
                                                                                                                            </a-drawer>
                                                                                                                          </a-spin>
                                                                                                                        </a-card>

</template>

<script setup lang="ts">
import { useProtocolSnmpDetailLogic } from "@/features/protocol/snmp/SnmpDetailLogic";
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as snmpApi from "@/api/services/SnmpApi";
import * as routes from "@/constants/Routes";
import * as uuidGenerator from "@/utils/modules/UuidGenerator";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SnmpModelImport" });
const __emitDecl = defineEmits([]);
const {__getPath, itemList, __route, __router, __t, __te, __locale, __vuex, __form_ref_form, __form_ref_EditForm, form, EditForm, pagination, DataRecordType, configurationModel, displayPageList, searchText, searchInput, searchedColumn, alarmStatus, recordStatus, selectDataTableUuid, rowSelection, editVisible, error, editingKey, importUrl, importXML, defaultTabKey, messageShowLoad, version, columns, dataSource, selectedRows, value, desc, refreshRouteData, beforeUpload, getConfigurationModel, GetDisplayPage, handleSearch, handleReset, findDataTableSelectIndex, onDataTableSelect, onDataTableSelectAll, onClose, getAllMibs, handleChange, selectChange, edit, save, saveMibData, mibImport, mibImportxml, getSingleModelDetail, onSubmit, afterLogin, onBlackCLK, handleSelectChange, deleteRecord, alarmCharge, recordCharge, backToList, chargeDataRecordType, refsList, refs, __i18nProxy, state} = useProtocolSnmpDetailLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/protocol/SnmpDetail.css"></style>
