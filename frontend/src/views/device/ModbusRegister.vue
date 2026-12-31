<template>
<div>
  <template v-if="!(registerGroupListTable)">
    <a-card style="min-height: 400px">
      <a-space class="operator">
        <a-button type="primary" @click="addRegister">
          <a-icon type="folder-add">
          </a-icon>
          {{ $t('dataModel.modbusModel.add') }}</a-button>
          <a-divider type="vertical">
          </a-divider>
          <a-button type="primary" @click="handleExport">
            <a-icon type="export">
            </a-icon>
            {{ $t('dataModel.export') }}</a-button>
            <a-divider type="vertical">
            </a-divider>
            <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" @change="localUpgradeCharge">
              <a-button type="default">
                <a-icon type="import">
                </a-icon>
                {{ $t('dataModel.import') }}</a-button>
              </a-upload>
              <a-divider type="vertical">
              </a-divider>
              <a-button type="danger" :disabled="0==selectDataTableUuid.length" @click="deleteRecord">
                <a-icon type="delete">
                </a-icon>
                {{ $t('dataModel.delete') }}</a-button>
                <a-divider type="vertical">
                </a-divider>
                <a-button type="link" @click="(event) => { registerGroupListTable=true; }">
                  <a-icon type="backward">
                  </a-icon>
                  {{ $t('dataModel.modbusModel.Back') }}</a-button>
                </a-space>
                <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                  <a-table class="ant-table-tbody" :loading="false" :pagination="pagination" row-key="uuid" :row-selection="rowSelection" :columns="columns" :data-source="dataSource">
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
                          <template #oidName="slotScope, slotData, slotPosition, slotMeta">
                            <template v-if="searchText&amp;&amp;searchedColumn===slotMeta.dataIndex">
                              <span>
                                <template v-for="(item, index) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                                  <template v-if="item.toLowerCase()===searchText.toLowerCase()">
                                    <mark class="highlight" :key="index">
                                      {{ $t(item) }}</mark>
                                    </template>
                                    <template v-else>
                                      {{ $t(item) }}</template>
                                    </template>
                                  </span>
                                </template>
                                <template v-else>
                                  {{ $t(slotScope) }}</template>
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
                              </a-spin>
                              <div>
                                <a-spin style="z-index: 9999; margin-top: -600px" size="large" :spinning="ShowRegisterLoading" tip="Loading...">
                                  <a-drawer :title="isEditRegisterTrue?$t('dataModel.EditDataModel'):$t('dataModel.modbusModel.add')" :width="720" :visible="editVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                    <a-form :form="EditForm" layout="vertical">
                                      <a-row :gutter="16">
                                        <a-col :span="10">
                                          <a-form-item :label="$t('dataModel.editData.dataName')">
                                            <a-input v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal')}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="6">
                                          <a-form-item :label="$t('dataModel.modbusModel.RegisterAddr')">
                                            <a-input v-decorator="['registerAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.RegisterAddr')}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="8">
                                          <a-form-item :label="$t('dataModel.editData.dataType')">
                                            <a-select autocomplete="autocomplete" v-decorator="['dataType',{rules:[{required:true,message:$t('dataModel.editData.dataType')}]}]" @change="changeDataType">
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
                                                  <a-row :gutter="16">
                                                    <template v-if="'Long'==dataType||'Float'==dataType">
                                                      <a-col :span="12">
                                                        <a-form-item :label="$t('dataModel.editData.DataOrder')">
                                                          <a-select autocomplete="autocomplete" v-decorator="['ByteOrder',{rules:[{required:false,message:$t('dataModel.editData.DataOrder')}]}]">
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
                                                                <a-form-item :label="$t('dataModel.editData.floatCount')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['FloatAccuracy',{rules:[{required:false,message:$t('dataModel.editData.floatCount')}],initialValue:'2'}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                            </template>
                                                            <template v-if="'Long64'==dataType||'Float64'==dataType">
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('dataModel.editData.DataOrder')">
                                                                  <a-select autocomplete="autocomplete" v-decorator="['ByteOrder',{rules:[{required:false,message:$t('dataModel.editData.DataOrder')}]}]">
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
                                                                        <a-form-item :label="$t('dataModel.editData.floatCount')">
                                                                          <a-input autocomplete="autocomplete" v-decorator="['FloatAccuracy',{rules:[{required:false,message:$t('dataModel.editData.floatCount')}],initialValue:'2'}]">
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                    </template>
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
                                                                        <a-form-item :label="$t('dataModel.editData.dataAuth')">
                                                                          <a-select autocomplete="autocomplete" v-decorator="['dataAuth',{rules:[{required:true,message:$t('dataModel.editData.dataAuth')}]}]">
                                                                            <a-select-option value="ReadOnly">
                                                                              ReadOnly</a-select-option>
                                                                              <a-select-option value="ReadWrite">
                                                                                ReadWrite</a-select-option>
                                                                              </a-select>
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
                                                                                                                  <a-select-option value="4">
                                                                                                                    {{ $t('dataModel.dataRecordExactly') }}</a-select-option>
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
                                                                                                            <template v-if="recordStatus&amp;&amp;4==DataRecordType">
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :label="$t('dataModel.dataRecordExactlyInterval')">
                                                                                                                  <a-select autocomplete="autocomplete" v-decorator="['dataRecordExactlyInterval',{rules:[{required:true,message:$t('dataModel.dataRecordExactlyInterval')}],initialValue:'5'}]">
                                                                                                                    <a-select-option value="1">
                                                                                                                      {{ $t('dataModel.dataRecordExactly5') }}</a-select-option>
                                                                                                                      <a-select-option value="2">
                                                                                                                        {{ $t('dataModel.dataRecordExactly10') }}</a-select-option>
                                                                                                                        <a-select-option value="3">
                                                                                                                          {{ $t('dataModel.dataRecordExactly15') }}</a-select-option>
                                                                                                                          <a-select-option value="4">
                                                                                                                            {{ $t('dataModel.dataRecordExactly30') }}</a-select-option>
                                                                                                                            <a-select-option value="5">
                                                                                                                              {{ $t('dataModel.dataRecordExactly60') }}</a-select-option>
                                                                                                                            </a-select>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </template>
                                                                                                                    </div>
                                                                                                                  </template>
                                                                                                                </a-row>
                                                                                                              </a-form>
                                                                                                              <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                                                                                <a-button :style="{marginRight:'8px'}" type="primary" @click="save()">
                                                                                                                  {{ isEditRegisterTrue?$t('device.EditButton'):$t('dataModel.modbusModel.add') }}
                                                                                                                </a-button>
                                                                                                                <a-button @click="onClose">
                                                                                                                  {{ $t('device.CancelButton') }}</a-button>
                                                                                                                </div>
                                                                                                              </a-drawer>
                                                                                                            </a-spin>
                                                                                                          </div>
                                                                                                        </a-card>
                                                                                                      </template>
                                                                                                      <template v-if="registerGroupListTable">
                                                                                                        <a-card style="min-height: 400px">
                                                                                                          <a-space class="operator">
                                                                                                            <a-button type="primary" @click="(event) => { RegisterVisible=true,isEditTrue=false; }">
                                                                                                              <a-icon type="plus">
                                                                                                              </a-icon>
                                                                                                              {{ $t('dataModel.modbusModel.RegisterGroup') }}</a-button>
                                                                                                              <a-button type="default" @click="onBlackCLK()">
                                                                                                                <a-icon type="backward">
                                                                                                                </a-icon>
                                                                                                                {{ $t('dataModel.modbusModel.Back') }}</a-button>
                                                                                                              </a-space>
                                                                                                              <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                                                                                <a-table class="ant-table-tbody" :pagination="pagination" row-key="uuid" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                                                                                                                  <template v-for="(item, index) in registerGroupColumns">
                                                                                                                    <template :slot="item.slotName">
                                                                                                                      <span :key="index">
                                                                                                                        {{ $t(item.slotName) }}</span>
                                                                                                                      </template>
                                                                                                                    </template>
                                                                                                                    <template #function="slotScope">
                                                                                                                      <template v-if="1==slotScope">
                                                                                                                        <span>
                                                                                                                          0{{ slotScope }} {{ $t('dataModel.modbusModel.FunctionReadCoils') }}
                                                                                                                        </span>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <template v-if="2==slotScope">
                                                                                                                          <span>
                                                                                                                            0{{ slotScope }} {{ $t('dataModel.modbusModel.FunctionReadDisCrete') }}
                                                                                                                          </span>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                          <template v-if="3==slotScope">
                                                                                                                            <span>
                                                                                                                              0{{ slotScope }} {{ $t('dataModel.modbusModel.FunctionReadHoldingRegisters') }}
                                                                                                                            </span>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                            <template v-if="4==slotScope">
                                                                                                                              <span>
                                                                                                                                0{{ slotScope }} {{ $t('dataModel.modbusModel.FunctionReadInputRegisters') }}
                                                                                                                              </span>
                                                                                                                            </template>
                                                                                                                          </template>
                                                                                                                        </template>
                                                                                                                      </template>
                                                                                                                    </template>
                                                                                                                    <template #action="slotScope, slotData">
                                                                                                                      <div class="editable-row-operations">
                                                                                                                        <span>
                                                                                                                          <a @click="editRegisterConfig(slotData)">
                                                                                                                            <a-icon type="edit">
                                                                                                                            </a-icon>
                                                                                                                            {{ $t('dataModel.modbusModel.edit') }}</a>
                                                                                                                          </span>
                                                                                                                          <a-divider type="vertical">
                                                                                                                          </a-divider>
                                                                                                                          <span>
                                                                                                                            <a @click="registerConfig(slotData.uuid)">
                                                                                                                              <a-icon type="caret-right">
                                                                                                                              </a-icon>
                                                                                                                              {{ $t('dataModel.modbusModel.RegisterGroupConfig') }}</a>
                                                                                                                            </span>
                                                                                                                            <a-divider type="vertical">
                                                                                                                            </a-divider>
                                                                                                                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRegisterGroupRecord(slotData.uuid)">
                                                                                                                              <a-icon style="color: red" type="question-circle-o" slot="icon">
                                                                                                                              </a-icon>
                                                                                                                              <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                                                                                                              </a-icon>
                                                                                                                              <a style="color: #eb2f96">
                                                                                                                                {{ $t('dataModel.delete') }}</a>
                                                                                                                              </a-popconfirm>
                                                                                                                            </div>
                                                                                                                          </template>
                                                                                                                        </a-table>
                                                                                                                      </a-spin>
                                                                                                                    </a-card>
                                                                                                                  </template>
                                                                                                                  <a-modal size="large" :bodyStyle="{width:'800px',height:'210px'}" :title="isEditTrue?$t('dataModel.modbusModel.EditRegisterGroup'):$t('dataModel.modbusModel.RegisterGroup')" on-ok="handleOk" v-model="RegisterVisible">
                                                                                                                    <template slot="footer">
                                                                                                                      <div>
                                                                                                                        <a-button type="primary" key="submit" @click="addRegisterGroup">
                                                                                                                          {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                                                                          <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                                                                            {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <a-form :form="RegisterForm" layout="vertical" @submit="addRegisterGroup">
                                                                                                                          <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                                                                                                          </a-alert>
                                                                                                                          <a-form-item :label="$t('dataModel.modbusModel.RegisterGroupName')" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="['RegisterGroupName',{rules:[{required:true,message:$t('dataModel.modbusModel.RegisterGroupName'),whitespace:true}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                          <a-form-item :label="$t('dataModel.modbusModel.RegisterFunction')" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                            <a-select v-decorator="['RegisterFunction',{rules:[{required:true,message:$t('dataModel.modbusModel.RegisterFunction'),whitespace:true}]}]">
                                                                                                                              <a-select-option value="1">
                                                                                                                                01 {{ $t('dataModel.modbusModel.FunctionReadCoils') }}</a-select-option>
                                                                                                                                <a-select-option value="2">
                                                                                                                                  02 {{ $t('dataModel.modbusModel.FunctionReadDisCrete') }}</a-select-option>
                                                                                                                                  <a-select-option value="3">
                                                                                                                                    03 {{ $t('dataModel.modbusModel.FunctionReadHoldingRegisters') }}
                                                                                                                                  </a-select-option>
                                                                                                                                  <a-select-option value="4">
                                                                                                                                    04 {{ $t('dataModel.modbusModel.FunctionReadInputRegisters') }}
                                                                                                                                  </a-select-option>
                                                                                                                                </a-select>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label="$t('dataModel.modbusModel.RegisterStartAddress')" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                                <a-input autocomplete="autocomplete" v-decorator="['RegisterStartAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.RegisterStartAddress'),whitespace:true}]}]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label="$t('dataModel.modbusModel.RegisterCount')" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                                <a-input autocomplete="autocomplete" v-decorator="['RegisterCount',{rules:[{required:true,message:$t('dataModel.modbusModel.RegisterCount'),whitespace:true}]}]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-form>
                                                                                                                          </a-modal>
                                                                                                                        </div>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as modbusApi from "@/api/services/ModbusApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
var itemList = [];
export default {
  name: "ModbusModelRegister",
  data: function () {
    var componentInstance = this;
    return {
      isEditRegisterTrue: true,
      isEditTrue: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      localUpgradeUrl: routes.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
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
        onFilter: function (toLowerCaseValue, recordData) {
          return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (dataValue) {
          dataValue && setTimeout(function () {
            componentInstance.searchInput.focus();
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
      dataSource: itemList,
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
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return localValue = componentInstanceSecondary.dataSource.map(function (entryItem) {
                var resultRecord = {};
                for (var currentValueSecondary in componentInstanceSecondary.json_fields_cn) {
                  var localValue2Value = componentInstanceSecondary.json_fields_cn[currentValueSecondary];
                  if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                    if ("object" === typeofValue(localValue2Value) && localValue2Value.field) {
                      var memberValue = entryItem[localValue2Value.field];
                      localValue2Value.callback ? resultRecord[currentValueSecondary] = localValue2Value.callback(memberValue) : resultRecord[currentValueSecondary] = memberValue;
                    }
                  }
                }
                return resultRecord;
              }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstanceSecondary.json_fields_cn, componentInstanceSecondary.exportName, "", false);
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
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? resultValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : resultValue();
      } else resultValue();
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
    localUpgradeCharge: function (fileValue) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.registerAddressList(this.registerUUID)) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    onCellChange: function (recordItem, event) {
      var entityRecord = {
          uuid: recordItem.uuid,
          name: event.target.value,
          auth: recordItem.auth,
          type: recordItem.type,
          ByteOrder: recordItem.ByteOrder,
          unit: recordItem.unit,
          conversionExpression: recordItem.conversionExpression,
          alarm: recordItem.alarm,
          alarmLevel: recordItem.alarmLevel,
          AlarmMessage: recordItem.AlarmMessage,
          AlarmClearMessage: recordItem.AlarmClearMessage,
          record: recordItem.record,
          RecordType: recordItem.RecordType,
          recordInterval: recordItem.recordInterval,
          RecordDataCharge: recordItem.RecordDataCharge
        },
        componentInstanceTertiary = this;
      modbusApi.modbusModelRegisterEdit(entityRecord).then(function (response) {
        if (response.data.code == 200) {
          var computedValue = toConsumableArray(componentInstanceTertiary.dataSource),
            memberValueSecondary = computedValue.filter(function (entryItemSecondary) {
              return componentInstanceTertiary.editingKey === entryItemSecondary.uuid;
            })[0];
          memberValueSecondary && (memberValueSecondary.name = event.target.value, memberValueSecondary.auth = recordItem.auth, memberValueSecondary.type = recordItem.type, memberValueSecondary.ByteOrder = recordItem.ByteOrder, memberValueSecondary.unit = recordItem.unit, memberValueSecondary.conversionExpression = recordItem.conversionExpression, memberValueSecondary.alarm = recordItem.alarm, memberValueSecondary.alarmLevel = recordItem.alarmLevel, memberValueSecondary.AlarmMessage = recordItem.AlarmMessage, memberValueSecondary.AlarmClearMessage = recordItem.AlarmClearMessage, memberValueSecondary.record = recordItem.record, memberValueSecondary.RecordType = recordItem.RecordType, memberValueSecondary.recordInterval = recordItem.recordInterval, memberValueSecondary.RecordDataCharge = recordItem.RecordDataCharge, componentInstanceTertiary.dataSource = computedValue);
          componentInstanceTertiary.editVisible = false;
        } else componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("dataModel.saveFailed"));
      });
    },
    changeDataType: function (fieldValueSecondary) {
      this.dataType = fieldValueSecondary;
    },
    onClose: function () {
      this.editVisible = false;
    },
    findDataTableSelectIndex: function (fieldValueTertiary) {
      for (var numericValue = 0; numericValue < this.selectDataTableUuid.length; numericValue++) if (this.selectDataTableUuid[numericValue] == fieldValueTertiary) return numericValue;
      return -1;
    },
    onDataTableSelect: function (recordInfo, fieldValueQuaternary, fieldValueQuinary) {
      if (fieldValueQuaternary) this.selectDataTableUuid.push(recordInfo.uuid);else {
        var findDataTableSelectIndexValue = this.findDataTableSelectIndex(recordInfo.uuid);
        -1 != findDataTableSelectIndexValue && this.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
      }
    },
    onDataTableSelectAll: function (fieldValueSenary, lengthValue, lengthValueSecondary) {
      if (fieldValueSenary) for (var numericValueSecondary = 0; numericValueSecondary < lengthValue.length; numericValueSecondary++) {
        -1 == this.findDataTableSelectIndex(lengthValue[numericValueSecondary].uuid) && this.selectDataTableUuid.push(lengthValue[numericValueSecondary].uuid);
      } else for (var numericValueTertiary = 0; numericValueTertiary < lengthValueSecondary.length; numericValueTertiary++) {
        var findDataTableSelectIndexValueSecondary = this.findDataTableSelectIndex(lengthValueSecondary[numericValueTertiary].uuid);
        -1 != findDataTableSelectIndexValueSecondary && this.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
      }
    },
    addRegister: function () {
      this.isEditRegisterTrue = false;
      this.editVisible = true;
    },
    edit: function (recordEntry) {
      var componentInstanceQuaternary = this;
      this.isEditRegisterTrue = true;
      this.editingKey = recordEntry.uuid;
      this.alarmStatus = recordEntry.alarm;
      this.recordStatus = recordEntry.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordEntry.RecordType;
      recordEntry.recordInterval == 0 && (recordEntry.recordInterval = 1);
      this.dataType = recordEntry.type;
      setTimeout(function () {
        componentInstanceQuaternary.EditForm.setFieldsValue({
          name: recordEntry.name,
          registerAddress: recordEntry.registerAddress.toString(),
          dataType: recordEntry.type,
          dataAuth: recordEntry.auth,
          dataUnit: recordEntry.unit,
          NodeIDDec: recordEntry.Description,
          FloatAccuracy: recordEntry.FloatAccuracy,
          ConversionExpression: recordEntry.conversionExpression
        });
        "Long" != recordEntry.type && "Float" != recordEntry.type && "Float64" != recordEntry.type && "Long64" != recordEntry.type || componentInstanceQuaternary.EditForm.setFieldsValue({
          ByteOrder: recordEntry.ByteOrder
        });
        recordEntry.alarm == 1 ? componentInstanceQuaternary.EditForm.setFieldsValue({
          dataAlarm: recordEntry.alarm.toString(),
          AlarmLevel: recordEntry.alarmLevel.toString(),
          dataRecord: recordEntry.record.toString(),
          AlarmMessage: recordEntry.AlarmMessage,
          AlarmClearMessage: recordEntry.AlarmClearMessage
        }) : recordEntry.record == 1 ? componentInstanceQuaternary.EditForm.setFieldsValue({
          dataAlarm: recordEntry.alarm.toString(),
          dataRecord: recordEntry.record.toString(),
          dataRecordType: recordEntry.RecordType.toString(),
          dataRecordChargeValue: recordEntry.RecordDataCharge.toString(),
          dataRecordExactlyInterval: void 0 !== recordEntry.RecordDataTimely ? recordEntry.RecordDataTimely.toString() : "",
          dataRecordTime: recordEntry.recordInterval.toString()
        }) : componentInstanceQuaternary.EditForm.setFieldsValue({
          dataRecord: recordEntry.record.toString(),
          dataAlarm: recordEntry.alarm.toString()
        });
        componentInstanceQuaternary.ShowRegisterLoading = false;
      }, 1000);
      this.editVisible = true;
    },
    save: function () {
      var componentInstanceQuinary = this;
      if (this.isEditRegisterTrue) this.EditForm.validateFields(function (fieldValueSeptenary) {
        if (!fieldValueSeptenary) {
          var entityRecordSecondary = {
              uuid: componentInstanceQuinary.editingKey,
              name: componentInstanceQuinary.EditForm.getFieldValue("name"),
              registerAddress: parseInt(componentInstanceQuinary.EditForm.getFieldValue("registerAddress")),
              auth: componentInstanceQuinary.EditForm.getFieldValue("dataAuth"),
              type: componentInstanceQuinary.EditForm.getFieldValue("dataType"),
              ByteOrder: componentInstanceQuinary.EditForm.getFieldValue("ByteOrder"),
              unit: componentInstanceQuinary.EditForm.getFieldValue("dataUnit"),
              conversionExpression: componentInstanceQuinary.EditForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataAlarm")),
              alarmLevel: parseInt(componentInstanceQuinary.EditForm.getFieldValue("AlarmLevel")),
              AlarmMessage: componentInstanceQuinary.EditForm.getFieldValue("AlarmMessage"),
              AlarmClearMessage: componentInstanceQuinary.EditForm.getFieldValue("AlarmClearMessage"),
              record: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecord")),
              RecordType: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecordType")),
              recordInterval: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecordTime")),
              FloatAccuracy: componentInstanceQuinary.EditForm.getFieldValue("FloatAccuracy"),
              RecordDataCharge: componentInstanceQuinary.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuinary.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
              RecordDataTimely: componentInstanceQuinary.EditForm.getFieldValue("dataRecordExactlyInterval") ? componentInstanceQuinary.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
            },
            currentValueTertiary = componentInstanceQuinary;
          modbusApi.modbusModelRegisterEdit(entityRecordSecondary).then(function (responseSecondary) {
            if (responseSecondary.data.code == 200) {
              var computedValueSecondary = toConsumableArray(currentValueTertiary.dataSource),
                memberValueTertiary = computedValueSecondary.filter(function (entryItemTertiary) {
                  return currentValueTertiary.editingKey === entryItemTertiary.uuid;
                })[0];
              memberValueTertiary && (memberValueTertiary.name = currentValueTertiary.EditForm.getFieldValue("name"), memberValueTertiary.registerAddress = currentValueTertiary.EditForm.getFieldValue("registerAddress"), memberValueTertiary.auth = currentValueTertiary.EditForm.getFieldValue("dataAuth"), memberValueTertiary.type = currentValueTertiary.EditForm.getFieldValue("dataType"), memberValueTertiary.ByteOrder = currentValueTertiary.EditForm.getFieldValue("ByteOrder"), memberValueTertiary.unit = currentValueTertiary.EditForm.getFieldValue("dataUnit"), memberValueTertiary.conversionExpression = currentValueTertiary.EditForm.getFieldValue("ConversionExpression"), memberValueTertiary.alarm = parseInt(currentValueTertiary.EditForm.getFieldValue("dataAlarm")), memberValueTertiary.alarmLevel = parseInt(currentValueTertiary.EditForm.getFieldValue("AlarmLevel")), memberValueTertiary.AlarmMessage = currentValueTertiary.EditForm.getFieldValue("AlarmMessage"), memberValueTertiary.AlarmClearMessage = currentValueTertiary.EditForm.getFieldValue("AlarmClearMessage"), memberValueTertiary.record = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecord")), memberValueTertiary.RecordType = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecordType")), memberValueTertiary.recordInterval = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecordTime")), memberValueTertiary.FloatAccuracy = currentValueTertiary.EditForm.getFieldValue("FloatAccuracy"), memberValueTertiary.RecordDataCharge = currentValueTertiary.EditForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", memberValueTertiary.RecordDataTimely = currentValueTertiary.EditForm.getFieldValue("dataRecordExactlyInterval") ? currentValueTertiary.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : "", currentValueTertiary.dataSource = computedValueSecondary);
              currentValueTertiary.$message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
              currentValueTertiary.editVisible = false;
            } else currentValueTertiary.$message.error(currentValueTertiary.$t("dataModel.saveFailed"));
          });
        }
      });else {
        var componentInstanceSenary = this;
        this.EditForm.validateFields(function (fieldValueOctonary) {
          if (!fieldValueOctonary) {
            var registerGroupUuidRecord = {
              registerGroupUuid: componentInstanceQuinary.registerUUID,
              muid: componentInstanceQuinary.$route.params.uid,
              name: componentInstanceQuinary.EditForm.getFieldValue("name"),
              registerAddress: parseInt(componentInstanceQuinary.EditForm.getFieldValue("registerAddress")),
              auth: componentInstanceQuinary.EditForm.getFieldValue("dataAuth"),
              type: componentInstanceQuinary.EditForm.getFieldValue("dataType"),
              ByteOrder: componentInstanceQuinary.EditForm.getFieldValue("ByteOrder"),
              unit: componentInstanceQuinary.EditForm.getFieldValue("dataUnit"),
              conversionExpression: componentInstanceQuinary.EditForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataAlarm")),
              alarmLevel: parseInt(componentInstanceQuinary.EditForm.getFieldValue("AlarmLevel")),
              AlarmMessage: componentInstanceQuinary.EditForm.getFieldValue("AlarmMessage"),
              AlarmClearMessage: componentInstanceQuinary.EditForm.getFieldValue("AlarmClearMessage"),
              record: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecord")),
              RecordType: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecordType")),
              recordInterval: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecordTime")),
              FloatAccuracy: componentInstanceQuinary.EditForm.getFieldValue("FloatAccuracy"),
              RecordDataCharge: componentInstanceQuinary.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuinary.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
              RecordDataTimely: componentInstanceQuinary.EditForm.getFieldValue("dataRecordExactlyInterval") ? componentInstanceQuinary.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
            };
            modbusApi.modbusModelRegisterAdd(registerGroupUuidRecord).then(function (responseTertiary) {
              responseTertiary.data.code == 200 ? (componentInstanceSenary.registerAddressList(componentInstanceSenary.registerUUID), componentInstanceSenary.$message.success(componentInstanceSenary.$t("dataModel.saveSuccess")), componentInstanceSenary.editVisible = false) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("dataModel.saveFailed"));
            });
          }
        });
      }
    },
    addRegisterGroup: function () {
      var componentInstanceSeptenary = this;
      this.isEditTrue ? this.RegisterForm.validateFields(function (fieldValueNonary) {
        if (!fieldValueNonary) {
          var entityRecordTertiary = {
              uuid: componentInstanceSeptenary.registerUUID,
              name: componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterGroupName"),
              function: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterFunction")),
              registerStart: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterStartAddress")),
              registerCount: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterCount"))
            },
            patternValue = new RegExp(/^[0-9]*$/);
          if (!patternValue.test(entityRecordTertiary.registerCount) || !patternValue.test(entityRecordTertiary.registerStart)) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.MustBeNumber"));
          if (entityRecordTertiary.registerCount > 125 || entityRecordTertiary.registerCount <= 0 || !patternValue.test(entityRecordTertiary.registerCount) || !patternValue.test(entityRecordTertiary.registerStart)) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.RegisterQuantityError"));
          componentInstanceSeptenary.RegisterVisible = false;
          var currentValueQuaternary = componentInstanceSeptenary;
          componentInstanceSeptenary.messageShowLoad = true;
          modbusApi.modbusModelRegisterGroupEdit(entityRecordTertiary).then(function (responseQuaternary) {
            currentValueQuaternary.messageShowLoad = false;
            responseQuaternary.data.code == 2002 ? (currentValueQuaternary.registerGroupList(), currentValueQuaternary.$message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseQuaternary.data.code == 2001 ? currentValueQuaternary.$message.error(currentValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : currentValueQuaternary.$message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
          }).catch(function () {
            currentValueQuaternary.messageShowLoad = false;
            currentValueQuaternary.$message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.RegisterForm.validateFields(function (fieldValueDenary) {
        if (!fieldValueDenary) {
          var muidRecord = {
              muid: componentInstanceSeptenary.$route.params.uid,
              name: componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterGroupName"),
              function: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterFunction")),
              registerStart: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterStartAddress")),
              registerCount: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterCount"))
            },
            patternValueSecondary = new RegExp(/^[0-9]*$/);
          if (!patternValueSecondary.test(muidRecord.registerCount) || !patternValueSecondary.test(muidRecord.registerStart)) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.MustBeNumber"));
          if (muidRecord.registerCount > 125 || muidRecord.registerCount <= 0 || !patternValueSecondary.test(muidRecord.registerCount) || !patternValueSecondary.test(muidRecord.registerStart)) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.RegisterQuantityError"));
          componentInstanceSeptenary.RegisterVisible = false;
          var currentValueQuinary = componentInstanceSeptenary;
          componentInstanceSeptenary.messageShowLoad = true;
          modbusApi.modbusModelRegisterGroupAdd(muidRecord).then(function (responseQuinary) {
            currentValueQuinary.messageShowLoad = false;
            responseQuinary.data.code == 2002 ? (currentValueQuinary.registerGroupList(), currentValueQuinary.$message.success(currentValueQuinary.$t("dataModel.saveSuccess"))) : responseQuinary.data.code == 2001 ? currentValueQuinary.$message.error(currentValueQuinary.$t("dataModel.modbusModel.RegisterExist")) : currentValueQuinary.$message.error(currentValueQuinary.$t("dataModel.saveFailed"));
          }).catch(function () {
            currentValueQuinary.messageShowLoad = false;
            currentValueQuinary.$message.error(currentValueQuinary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    registerGroupList: function () {
      var componentInstanceOctonary = this;
      this.messageShowLoad = true;
      componentInstanceOctonary.registerGroupDataSource = [];
      var muidRecordSecondary = {
        muid: this.$route.params.uid
      };
      modbusApi.modbusModelRegisterGroupList(muidRecordSecondary).then(function (responseSenary) {
        componentInstanceOctonary.messageShowLoad = false;
        componentInstanceOctonary.registerGroupDataSource = null == responseSenary.data.list ? [] : responseSenary.data.list;
      });
    },
    deleteRegisterGroupRecord: function (fieldValueAuxiliary) {
      var componentInstanceNonary = this,
        uuidRecord = {
          uuid: fieldValueAuxiliary
        };
      this.messageShowLoad = true;
      modbusApi.modbusModelRegisterGroupDel(uuidRecord).then(function (responseSeptenary) {
        responseSeptenary.data.code == 0 ? (componentInstanceNonary.registerGroupDataSource = componentInstanceNonary.registerGroupDataSource.filter(function (entryItemQuaternary) {
          return entryItemQuaternary.uuid !== fieldValueAuxiliary;
        }), componentInstanceNonary.selectedRows = componentInstanceNonary.selectedRows.filter(function (entryItemQuinary) {
          return entryItemQuinary.uuid !== fieldValueAuxiliary;
        }), componentInstanceNonary.$message.success(componentInstanceNonary.$t("dataModel.modbusModel.RegisterDeLSuccess"))) : responseSeptenary.data.code == 2002 && componentInstanceNonary.$message.success(componentInstanceNonary.$t("dataModel.modbusModel.RegisterDeLFailed"));
        componentInstanceNonary.messageShowLoad = false;
      });
    },
    registerConfig: function (fieldValueAlternate) {
      this.registerGroupListTable = false;
      this.registerUUID = fieldValueAlternate;
      this.registerAddressList(fieldValueAlternate);
    },
    editRegisterConfig: function (optionRecord) {
      this.isEditTrue = true;
      this.registerUUID = optionRecord.uuid;
      this.RegisterVisible = true;
      var componentInstanceDenary = this;
      setTimeout(function () {
        componentInstanceDenary.RegisterForm.setFieldsValue({
          RegisterGroupName: optionRecord.name,
          RegisterFunction: optionRecord.function.toString(),
          RegisterStartAddress: optionRecord.registerStart.toString(),
          RegisterCount: optionRecord.registerCount.toString()
        });
      }, 100);
    },
    registerAddressList: function (fieldValueBackup) {
      this.messageShowLoad = true;
      var componentInstanceAuxiliary = this;
      componentInstanceAuxiliary.dataSource = [];
      var uuidRecordSecondary = {
        uuid: fieldValueBackup
      };
      modbusApi.modbusModelRegisterList(uuidRecordSecondary).then(function (responseOctonary) {
        componentInstanceAuxiliary.dataSource = null == responseOctonary.data.list ? [] : responseOctonary.data.list;
        componentInstanceAuxiliary.messageShowLoad = false;
      });
    },
    deleteRecord: function () {
      var componentInstanceAlternate = this;
      this.$confirm({
        content: componentInstanceAlternate.$t("dataModel.deleteConfirm"),
        okText: componentInstanceAlternate.$t("displayModel.ConfirmOk"),
        onOk: function () {
          if (componentInstanceAlternate.selectDataTableUuid.length != 0) {
            var uuidRecordTertiary = {
              uuid: componentInstanceAlternate.selectDataTableUuid
            };
            modbusApi.modbusModelRegisterDel(uuidRecordTertiary).then(function (responseNonary) {
              if (responseNonary.data.code == 0) {
                componentInstanceAlternate.$message.success(componentInstanceAlternate.$t("dataModel.deleteSuccess"));
                for (var handleAction = function (fieldValueCached) {
                    componentInstanceAlternate.dataSource = componentInstanceAlternate.dataSource.filter(function (entryItemSenary) {
                      return entryItemSenary.uuid !== componentInstanceAlternate.selectDataTableUuid[fieldValueCached];
                    });
                    componentInstanceAlternate.selectedRows = componentInstanceAlternate.selectedRows.filter(function (entryItemSeptenary) {
                      return entryItemSeptenary.uuid !== componentInstanceAlternate.selectDataTableUuid[fieldValueCached];
                    });
                  }, numericValueQuaternary = 0; numericValueQuaternary < componentInstanceAlternate.selectDataTableUuid.length; numericValueQuaternary++) handleAction(numericValueQuaternary);
                componentInstanceAlternate.selectDataTableUuid = [];
              } else componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("dataModel.deleteFailed"));
            });
          }
        },
        cancelText: componentInstanceAlternate.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/ModbusModel");
    },
    alarmCharge: function (fieldValueCandidate) {
      this.alarmStatus = parseInt(fieldValueCandidate);
      var componentInstanceBackup = this;
      this.$nextTick(function () {
        componentInstanceBackup.EditForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (fieldValueCaptured) {
      this.recordStatus = parseInt(fieldValueCaptured);
    },
    chargeDataRecordType: function (fieldValueCombined) {
      this.DataRecordType = parseInt(fieldValueCombined);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-ecd906dc.css */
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
</style>
<style>
/* 反编译自原项目编译样式 chunk-526c571c.css */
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
</style>
