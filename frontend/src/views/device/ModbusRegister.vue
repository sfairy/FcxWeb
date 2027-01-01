<template>

<div>
  <template v-if="!(registerGroupListTable)">
    <a-card style="min-height: 400px">
      <a-space class="operator">
        <a-button type="primary" @click="addRegister">
          <AppIcon name="folder-add">
          </AppIcon>
          {{ $t('dataModel.modbusModel.add') }}</a-button>
          <a-divider type="vertical">
          </a-divider>
          <a-button type="primary" @click="handleExport">
            <AppIcon name="export">
            </AppIcon>
            {{ $t('dataModel.export') }}</a-button>
            <a-divider type="vertical">
            </a-divider>
            <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" @change="localUpgradeCharge">
              <a-button type="default">
                <AppIcon name="import">
                </AppIcon>
                {{ $t('dataModel.import') }}</a-button>
              </a-upload>
              <a-divider type="vertical">
              </a-divider>
              <a-button type="danger" :disabled="0==selectDataTableUuid.length" @click="deleteRecord">
                <AppIcon name="delete">
                </AppIcon>
                {{ $t('dataModel.delete') }}</a-button>
                <a-divider type="vertical">
                </a-divider>
                <a-button type="link" @click="(event) => { registerGroupListTable=true; }">
                  <AppIcon name="backward">
                  </AppIcon>
                  {{ $t('dataModel.modbusModel.Back') }}</a-button>
                </a-space>
                <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                  <a-table class="ant-table-tbody" :loading="false" :pagination="pagination" row-key="uuid" :row-selection="rowSelection" :columns="columns" :data-source="dataSource">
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
                                        <AppIcon name="edit">
                                        </AppIcon>
                                        {{ $t('dataModel.edit') }}</a>
                                      </span>
                                    </div>
                                  </template>
                                </a-table>
                              </a-spin>
                              <div>
                                <a-spin style="z-index: 9999; margin-top: -600px" size="large" :spinning="ShowRegisterLoading" tip="Loading...">
                                  <a-drawer :title="isEditRegisterTrue?$t('dataModel.EditDataModel'):$t('dataModel.modbusModel.add')" :width="720" :open="editVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                    <a-form ref="__form_ref_EditForm" :model="EditForm.model"  layout="vertical">
                                      <a-row :gutter="16">
                                        <a-col :span="10">
                                          <a-form-item :name="'name'" :rules="[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal')}]" :label="$t('dataModel.editData.dataName')">
                                            <a-input v-model:value="EditForm.model['name']" >
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="6">
                                          <a-form-item :name="'registerAddress'" :rules="[{required:true,message:$t('dataModel.modbusModel.RegisterAddr')}]" :label="$t('dataModel.modbusModel.RegisterAddr')">
                                            <a-input v-model:value="EditForm.model['registerAddress']" >
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="8">
                                          <a-form-item :name="'dataType'" :rules="[{required:true,message:$t('dataModel.editData.dataType')}]" :label="$t('dataModel.editData.dataType')">
                                            <a-select v-model:value="EditForm.model['dataType']" autocomplete="autocomplete"  @change="changeDataType">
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
                                                        <a-form-item :name="'ByteOrder'" :rules="[{required:false,message:$t('dataModel.editData.DataOrder')}]" :label="$t('dataModel.editData.DataOrder')">
                                                          <a-select v-model:value="EditForm.model['ByteOrder']" autocomplete="autocomplete" >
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
                                                                <a-form-item :name="'FloatAccuracy'" :rules="[{required:false,message:$t('dataModel.editData.floatCount')}]" :label="$t('dataModel.editData.floatCount')">
                                                                  <a-input v-model:value="EditForm.model['FloatAccuracy']" autocomplete="autocomplete" >
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                            </template>
                                                            <template v-if="'Long64'==dataType||'Float64'==dataType">
                                                              <a-col :span="12">
                                                                <a-form-item :name="'ByteOrder'" :rules="[{required:false,message:$t('dataModel.editData.DataOrder')}]" :label="$t('dataModel.editData.DataOrder')">
                                                                  <a-select v-model:value="EditForm.model['ByteOrder']" autocomplete="autocomplete" >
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
                                                                        <a-form-item :name="'FloatAccuracy'" :rules="[{required:false,message:$t('dataModel.editData.floatCount')}]" :label="$t('dataModel.editData.floatCount')">
                                                                          <a-input v-model:value="EditForm.model['FloatAccuracy']" autocomplete="autocomplete" >
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                    </template>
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
                                                                        <a-form-item :name="'dataAuth'" :rules="[{required:true,message:$t('dataModel.editData.dataAuth')}]" :label="$t('dataModel.editData.dataAuth')">
                                                                          <a-select v-model:value="EditForm.model['dataAuth']" autocomplete="autocomplete" >
                                                                            <a-select-option value="ReadOnly">
                                                                              ReadOnly</a-select-option>
                                                                              <a-select-option value="ReadWrite">
                                                                                ReadWrite</a-select-option>
                                                                              </a-select>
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
                                                                                                                  <a-select-option value="4">
                                                                                                                    {{ $t('dataModel.dataRecordExactly') }}</a-select-option>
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
                                                                                                            <template v-if="recordStatus&amp;&amp;4==DataRecordType">
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :name="'dataRecordExactlyInterval'" :rules="[{required:true,message:$t('dataModel.dataRecordExactlyInterval')}]" :label="$t('dataModel.dataRecordExactlyInterval')">
                                                                                                                  <a-select v-model:value="EditForm.model['dataRecordExactlyInterval']" autocomplete="autocomplete" >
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
                                                                                                              <AppIcon name="plus">
                                                                                                              </AppIcon>
                                                                                                              {{ $t('dataModel.modbusModel.RegisterGroup') }}</a-button>
                                                                                                              <a-button type="default" @click="onBlackCLK()">
                                                                                                                <AppIcon name="backward">
                                                                                                                </AppIcon>
                                                                                                                {{ $t('dataModel.modbusModel.Back') }}</a-button>
                                                                                                              </a-space>
                                                                                                              <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                                                                                <a-table class="ant-table-tbody" :pagination="pagination" row-key="uuid" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                                                                                                                  <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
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
                                                                                                                            <AppIcon name="edit">
                                                                                                                            </AppIcon>
                                                                                                                            {{ $t('dataModel.modbusModel.edit') }}</a>
                                                                                                                          </span>
                                                                                                                          <a-divider type="vertical">
                                                                                                                          </a-divider>
                                                                                                                          <span>
                                                                                                                            <a @click="registerConfig(slotData.uuid)">
                                                                                                                              <AppIcon name="caret-right">
                                                                                                                              </AppIcon>
                                                                                                                              {{ $t('dataModel.modbusModel.RegisterGroupConfig') }}</a>
                                                                                                                            </span>
                                                                                                                            <a-divider type="vertical">
                                                                                                                            </a-divider>
                                                                                                                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRegisterGroupRecord(slotData.uuid)">
                                                                                                                              <template #icon><AppIcon style="color: red" name="question-circle-o" >
                                                                                                                              </AppIcon></template>
                                                                                                                              <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                                                                                                              </AppIcon>
                                                                                                                              <a style="color: #eb2f96">
                                                                                                                                {{ $t('dataModel.delete') }}</a>
                                                                                                                              </a-popconfirm>
                                                                                                                            </div>
                                                                                                                          </template>
                                                                                                                        </a-table>
                                                                                                                      </a-spin>
                                                                                                                    </a-card>
                                                                                                                  </template>
                                                                                                                  <a-modal size="large" :bodyStyle="{width:'800px',height:'210px'}" :title="isEditTrue?$t('dataModel.modbusModel.EditRegisterGroup'):$t('dataModel.modbusModel.RegisterGroup')" on-ok="handleOk" v-model:open="RegisterVisible">
                                                                                                                    <template #footer>
                                                                                                                      <div>
                                                                                                                        <a-button type="primary" key="submit" @click="addRegisterGroup">
                                                                                                                          {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                                                                          <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                                                                            {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <a-form ref="__form_ref_RegisterForm" :model="RegisterForm.model"  layout="vertical" @submit="addRegisterGroup">
                                                                                                                          <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                                                                                                          </a-alert>
                                                                                                                          <a-form-item :name="'RegisterGroupName'" :rules="[{required:true,message:$t('dataModel.modbusModel.RegisterGroupName'),whitespace:true}]" :label="$t('dataModel.modbusModel.RegisterGroupName')" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                            <a-input v-model:value="RegisterForm.model['RegisterGroupName']" autocomplete="autocomplete" >
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                          <a-form-item :name="'RegisterFunction'" :rules="[{required:true,message:$t('dataModel.modbusModel.RegisterFunction'),whitespace:true}]" :label="$t('dataModel.modbusModel.RegisterFunction')" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                            <a-select v-model:value="RegisterForm.model['RegisterFunction']" >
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
                                                                                                                              <a-form-item :name="'RegisterStartAddress'" :rules="[{required:true,message:$t('dataModel.modbusModel.RegisterStartAddress'),whitespace:true}]" :label="$t('dataModel.modbusModel.RegisterStartAddress')" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                                <a-input v-model:value="RegisterForm.model['RegisterStartAddress']" autocomplete="autocomplete" >
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :name="'RegisterCount'" :rules="[{required:true,message:$t('dataModel.modbusModel.RegisterCount'),whitespace:true}]" :label="$t('dataModel.modbusModel.RegisterCount')" :labelCol="{span:4}" :wrapperCol="{span:10}">
                                                                                                                                <a-input v-model:value="RegisterForm.model['RegisterCount']" autocomplete="autocomplete" >
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-form>
                                                                                                                          </a-modal>
                                                                                                                        </div>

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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { typeOfValue } from "@/utils/common/collection";
import * as modbusApi from "@/api/services/ModbusApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "ModbusModelRegister" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var itemList: DynamicValue[] = [];
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_EditForm = __ref(null);
const __form_ref_RegisterForm = __ref(null);
const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const RegisterForm = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
const isEditRegisterTrue = __ref(undefined);
const isEditTrue = __ref(undefined);
const pagination = __ref(undefined);
const localUpgradeUrl = __ref(undefined);
const DataRecordType = __ref(undefined);
const dataRecordExactlyInterval = __ref(undefined);
const registerGroupListTable = __ref(undefined);
const error = __ref(undefined);
const ShowRegisterLoading = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const searchText = __ref(undefined);
const searchInput = __ref(undefined);
const searchedColumn = __ref(undefined);
const selectDataTableUuid = __ref(undefined);
const rowSelection = __ref(undefined);
const registerUUID = __ref(undefined);
const RegisterVisible = __ref(undefined);
const editVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const RegisterMessageShowLoad = __ref(undefined);
const json_fields_cn = __ref(undefined);
const json_meta = __ref(undefined);
const exportName = __ref(undefined);
const columns = __ref(undefined);
const registerGroupColumns = __ref(undefined);
const dataSource = __ref(undefined);
const dataType = __ref(undefined);
const registerGroupDataSource = __ref(undefined);
const selectedRows = __ref(undefined);
function handleExport() {
  var componentInstanceSecondary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return localValue = componentInstanceSecondary.dataSource.map(function (entryItem?: DynamicValue) {
            var resultRecord: DynamicValue = {};
            for (var currentValueSecondary in componentInstanceSecondary.json_fields_cn) {
              var localValue2Value = componentInstanceSecondary.json_fields_cn[currentValueSecondary];
              if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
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
}
function isSpec(optionValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(optionValue);
}
function isValidateTxtNonSpec(inputValue, charAtValue, resultValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    __vm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? resultValue(new Error(__vm.$t("status.noSpecialCharOrSpace"))) : resultValue();
  } else resultValue();
}
function handleSearch(selectedValue, cellValue, rowValue) {
  cellValue();
  __vm.searchText = selectedValue[0];
  __vm.searchedColumn = rowValue;
}
function handleReset(payloadValue) {
  payloadValue();
  __vm.searchText = "";
}
function localUpgradeCharge(fileValue) {
  if (__vm.dataSource = [], __vm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + __vm.$t("dataModel.importSuccess")), __vm.registerAddressList(__vm.registerUUID)) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + __vm.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + __vm.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  __vm.messageShowLoad = false;
}
function onCellChange(recordItem, event) {
  var entityRecord: Record<string, DynamicValue> = {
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
    componentInstanceTertiary = __vm;
  modbusApi.modbusModelRegisterEdit(entityRecord).then(function (response?: DynamicValue) {
    if (response.data.code == 200) {
      var computedValue = toArray(componentInstanceTertiary.dataSource),
        memberValueSecondary = computedValue.filter(function (entryItemSecondary?: DynamicValue) {
          return componentInstanceTertiary.editingKey === entryItemSecondary.uuid;
        })[0];
      memberValueSecondary && (memberValueSecondary.name = event.target.value, memberValueSecondary.auth = recordItem.auth, memberValueSecondary.type = recordItem.type, memberValueSecondary.ByteOrder = recordItem.ByteOrder, memberValueSecondary.unit = recordItem.unit, memberValueSecondary.conversionExpression = recordItem.conversionExpression, memberValueSecondary.alarm = recordItem.alarm, memberValueSecondary.alarmLevel = recordItem.alarmLevel, memberValueSecondary.AlarmMessage = recordItem.AlarmMessage, memberValueSecondary.AlarmClearMessage = recordItem.AlarmClearMessage, memberValueSecondary.record = recordItem.record, memberValueSecondary.RecordType = recordItem.RecordType, memberValueSecondary.recordInterval = recordItem.recordInterval, memberValueSecondary.RecordDataCharge = recordItem.RecordDataCharge, componentInstanceTertiary.dataSource = computedValue);
      componentInstanceTertiary.editVisible = false;
    } else __message.error(componentInstanceTertiary.$t("dataModel.saveFailed"));
  });
}
function changeDataType(fieldValueSecondary) {
  __vm.dataType = fieldValueSecondary;
}
function onClose() {
  __vm.editVisible = false;
}
function findDataTableSelectIndex(fieldValueTertiary) {
  for (var numericValue = 0; numericValue < __vm.selectDataTableUuid.length; numericValue++) if (__vm.selectDataTableUuid[numericValue] == fieldValueTertiary) return numericValue;
  return -1;
}
function onDataTableSelect(recordInfo, fieldValueQuaternary, fieldValueQuinary) {
  if (fieldValueQuaternary) __vm.selectDataTableUuid.push(recordInfo.uuid);else {
    var findDataTableSelectIndexValue = __vm.findDataTableSelectIndex(recordInfo.uuid);
    -1 != findDataTableSelectIndexValue && __vm.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
  }
}
function onDataTableSelectAll(fieldValueSenary, lengthValue, lengthValueSecondary) {
  if (fieldValueSenary) for (var numericValueSecondary = 0; numericValueSecondary < lengthValue.length; numericValueSecondary++) {
    -1 == __vm.findDataTableSelectIndex(lengthValue[numericValueSecondary].uuid) && __vm.selectDataTableUuid.push(lengthValue[numericValueSecondary].uuid);
  } else for (var numericValueTertiary = 0; numericValueTertiary < lengthValueSecondary.length; numericValueTertiary++) {
    var findDataTableSelectIndexValueSecondary = __vm.findDataTableSelectIndex(lengthValueSecondary[numericValueTertiary].uuid);
    -1 != findDataTableSelectIndexValueSecondary && __vm.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
  }
}
function addRegister() {
  __vm.isEditRegisterTrue = false;
  __vm.editVisible = true;
}
function edit(recordEntry) {
  var componentInstanceQuaternary = __vm;
  __vm.isEditRegisterTrue = true;
  __vm.editingKey = recordEntry.uuid;
  __vm.alarmStatus = recordEntry.alarm;
  __vm.recordStatus = recordEntry.record;
  __vm.ShowRegisterLoading = true;
  __vm.DataRecordType = recordEntry.RecordType;
  recordEntry.recordInterval == 0 && (recordEntry.recordInterval = 1);
  __vm.dataType = recordEntry.type;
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
  __vm.editVisible = true;
}
function save() {
  var componentInstanceQuinary = __vm;
  if (__vm.isEditRegisterTrue) __vm.EditForm.validateFields(function (fieldValueSeptenary?: DynamicValue) {
    if (!fieldValueSeptenary) {
      var entityRecordSecondary: Record<string, DynamicValue> = {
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
      modbusApi.modbusModelRegisterEdit(entityRecordSecondary).then(function (responseSecondary?: DynamicValue) {
        if (responseSecondary.data.code == 200) {
          var computedValueSecondary = toArray(currentValueTertiary.dataSource),
            memberValueTertiary = computedValueSecondary.filter(function (entryItemTertiary?: DynamicValue) {
              return currentValueTertiary.editingKey === entryItemTertiary.uuid;
            })[0];
          memberValueTertiary && (memberValueTertiary.name = currentValueTertiary.EditForm.getFieldValue("name"), memberValueTertiary.registerAddress = currentValueTertiary.EditForm.getFieldValue("registerAddress"), memberValueTertiary.auth = currentValueTertiary.EditForm.getFieldValue("dataAuth"), memberValueTertiary.type = currentValueTertiary.EditForm.getFieldValue("dataType"), memberValueTertiary.ByteOrder = currentValueTertiary.EditForm.getFieldValue("ByteOrder"), memberValueTertiary.unit = currentValueTertiary.EditForm.getFieldValue("dataUnit"), memberValueTertiary.conversionExpression = currentValueTertiary.EditForm.getFieldValue("ConversionExpression"), memberValueTertiary.alarm = parseInt(currentValueTertiary.EditForm.getFieldValue("dataAlarm")), memberValueTertiary.alarmLevel = parseInt(currentValueTertiary.EditForm.getFieldValue("AlarmLevel")), memberValueTertiary.AlarmMessage = currentValueTertiary.EditForm.getFieldValue("AlarmMessage"), memberValueTertiary.AlarmClearMessage = currentValueTertiary.EditForm.getFieldValue("AlarmClearMessage"), memberValueTertiary.record = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecord")), memberValueTertiary.RecordType = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecordType")), memberValueTertiary.recordInterval = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecordTime")), memberValueTertiary.FloatAccuracy = currentValueTertiary.EditForm.getFieldValue("FloatAccuracy"), memberValueTertiary.RecordDataCharge = currentValueTertiary.EditForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", memberValueTertiary.RecordDataTimely = currentValueTertiary.EditForm.getFieldValue("dataRecordExactlyInterval") ? currentValueTertiary.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : "", currentValueTertiary.dataSource = computedValueSecondary);
          __message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
          currentValueTertiary.editVisible = false;
        } else __message.error(currentValueTertiary.$t("dataModel.saveFailed"));
      });
    }
  });else {
    var componentInstanceSenary = __vm;
    __vm.EditForm.validateFields(function (fieldValueOctonary?: DynamicValue) {
      if (!fieldValueOctonary) {
        var registerGroupUuidRecord: Record<string, DynamicValue> = {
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
        modbusApi.modbusModelRegisterAdd(registerGroupUuidRecord).then(function (responseTertiary?: DynamicValue) {
          responseTertiary.data.code == 200 ? (componentInstanceSenary.registerAddressList(componentInstanceSenary.registerUUID), __message.success(componentInstanceSenary.$t("dataModel.saveSuccess")), componentInstanceSenary.editVisible = false) : __message.error(componentInstanceSenary.$t("dataModel.saveFailed"));
        });
      }
    });
  }
}
function addRegisterGroup() {
  var componentInstanceSeptenary = __vm;
  __vm.isEditTrue ? __vm.RegisterForm.validateFields(function (fieldValueNonary?: DynamicValue) {
    if (!fieldValueNonary) {
      var entityRecordTertiary: Record<string, DynamicValue> = {
          uuid: componentInstanceSeptenary.registerUUID,
          name: componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterGroupName"),
          function: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterFunction")),
          registerStart: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterStartAddress")),
          registerCount: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterCount"))
        },
        patternValue = new RegExp(/^[0-9]*$/);
      if (!patternValue.test(entityRecordTertiary.registerCount) || !patternValue.test(entityRecordTertiary.registerStart)) return void __message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.MustBeNumber"));
      if (entityRecordTertiary.registerCount > 125 || entityRecordTertiary.registerCount <= 0 || !patternValue.test(entityRecordTertiary.registerCount) || !patternValue.test(entityRecordTertiary.registerStart)) return void __message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.RegisterQuantityError"));
      componentInstanceSeptenary.RegisterVisible = false;
      var currentValueQuaternary = componentInstanceSeptenary;
      componentInstanceSeptenary.messageShowLoad = true;
      modbusApi.modbusModelRegisterGroupEdit(entityRecordTertiary).then(function (responseQuaternary?: DynamicValue) {
        currentValueQuaternary.messageShowLoad = false;
        responseQuaternary.data.code == 2002 ? (currentValueQuaternary.registerGroupList(), __message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseQuaternary.data.code == 2001 ? __message.error(currentValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
      }).catch(function () {
        currentValueQuaternary.messageShowLoad = false;
        __message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
      });
    }
  }) : __vm.RegisterForm.validateFields(function (fieldValueDenary?: DynamicValue) {
    if (!fieldValueDenary) {
      var muidRecord: Record<string, DynamicValue> = {
          muid: componentInstanceSeptenary.$route.params.uid,
          name: componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterGroupName"),
          function: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterFunction")),
          registerStart: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterStartAddress")),
          registerCount: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterCount"))
        },
        patternValueSecondary = new RegExp(/^[0-9]*$/);
      if (!patternValueSecondary.test(muidRecord.registerCount) || !patternValueSecondary.test(muidRecord.registerStart)) return void __message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.MustBeNumber"));
      if (muidRecord.registerCount > 125 || muidRecord.registerCount <= 0 || !patternValueSecondary.test(muidRecord.registerCount) || !patternValueSecondary.test(muidRecord.registerStart)) return void __message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.RegisterQuantityError"));
      componentInstanceSeptenary.RegisterVisible = false;
      var currentValueQuinary = componentInstanceSeptenary;
      componentInstanceSeptenary.messageShowLoad = true;
      modbusApi.modbusModelRegisterGroupAdd(muidRecord).then(function (responseQuinary?: DynamicValue) {
        currentValueQuinary.messageShowLoad = false;
        responseQuinary.data.code == 2002 ? (currentValueQuinary.registerGroupList(), __message.success(currentValueQuinary.$t("dataModel.saveSuccess"))) : responseQuinary.data.code == 2001 ? __message.error(currentValueQuinary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentValueQuinary.$t("dataModel.saveFailed"));
      }).catch(function () {
        currentValueQuinary.messageShowLoad = false;
        __message.error(currentValueQuinary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function registerGroupList() {
  var componentInstanceOctonary = __vm;
  __vm.messageShowLoad = true;
  componentInstanceOctonary.registerGroupDataSource = [];
  var muidRecordSecondary: Record<string, DynamicValue> = {
    muid: __vm.$route.params.uid
  };
  modbusApi.modbusModelRegisterGroupList(muidRecordSecondary).then(function (responseSenary?: DynamicValue) {
    componentInstanceOctonary.messageShowLoad = false;
    componentInstanceOctonary.registerGroupDataSource = null == responseSenary.data.list ? [] : responseSenary.data.list;
  });
}
function deleteRegisterGroupRecord(fieldValueAuxiliary) {
  var componentInstanceNonary = __vm,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: fieldValueAuxiliary
    };
  __vm.messageShowLoad = true;
  modbusApi.modbusModelRegisterGroupDel(uuidRecord).then(function (responseSeptenary?: DynamicValue) {
    responseSeptenary.data.code == 0 ? (componentInstanceNonary.registerGroupDataSource = componentInstanceNonary.registerGroupDataSource.filter(function (entryItemQuaternary?: DynamicValue) {
      return entryItemQuaternary.uuid !== fieldValueAuxiliary;
    }), componentInstanceNonary.selectedRows = componentInstanceNonary.selectedRows.filter(function (entryItemQuinary?: DynamicValue) {
      return entryItemQuinary.uuid !== fieldValueAuxiliary;
    }), __message.success(componentInstanceNonary.$t("dataModel.modbusModel.RegisterDeLSuccess"))) : responseSeptenary.data.code == 2002 && __message.success(componentInstanceNonary.$t("dataModel.modbusModel.RegisterDeLFailed"));
    componentInstanceNonary.messageShowLoad = false;
  });
}
function registerConfig(fieldValueAlternate) {
  __vm.registerGroupListTable = false;
  __vm.registerUUID = fieldValueAlternate;
  __vm.registerAddressList(fieldValueAlternate);
}
function editRegisterConfig(optionRecord) {
  __vm.isEditTrue = true;
  __vm.registerUUID = optionRecord.uuid;
  __vm.RegisterVisible = true;
  var componentInstanceDenary = __vm;
  setTimeout(function () {
    componentInstanceDenary.RegisterForm.setFieldsValue({
      RegisterGroupName: optionRecord.name,
      RegisterFunction: optionRecord.function.toString(),
      RegisterStartAddress: optionRecord.registerStart.toString(),
      RegisterCount: optionRecord.registerCount.toString()
    });
  }, 100);
}
function registerAddressList(fieldValueBackup) {
  __vm.messageShowLoad = true;
  var componentInstanceAuxiliary = __vm;
  componentInstanceAuxiliary.dataSource = [];
  var uuidRecordSecondary: Record<string, DynamicValue> = {
    uuid: fieldValueBackup
  };
  modbusApi.modbusModelRegisterList(uuidRecordSecondary).then(function (responseOctonary?: DynamicValue) {
    componentInstanceAuxiliary.dataSource = null == responseOctonary.data.list ? [] : responseOctonary.data.list;
    componentInstanceAuxiliary.messageShowLoad = false;
  });
}
function deleteRecord() {
  var componentInstanceAlternate = __vm;
  __confirm({
    content: componentInstanceAlternate.$t("dataModel.deleteConfirm"),
    okText: componentInstanceAlternate.$t("displayModel.ConfirmOk"),
    onOk: function () {
      if (componentInstanceAlternate.selectDataTableUuid.length != 0) {
        var uuidRecordTertiary: Record<string, DynamicValue> = {
          uuid: componentInstanceAlternate.selectDataTableUuid
        };
        modbusApi.modbusModelRegisterDel(uuidRecordTertiary).then(function (responseNonary?: DynamicValue) {
          if (responseNonary.data.code == 0) {
            __message.success(componentInstanceAlternate.$t("dataModel.deleteSuccess"));
            for (var handleAction = function (fieldValueCached?: DynamicValue) {
                componentInstanceAlternate.dataSource = componentInstanceAlternate.dataSource.filter(function (entryItemSenary?: DynamicValue) {
                  return entryItemSenary.uuid !== componentInstanceAlternate.selectDataTableUuid[fieldValueCached];
                });
                componentInstanceAlternate.selectedRows = componentInstanceAlternate.selectedRows.filter(function (entryItemSeptenary?: DynamicValue) {
                  return entryItemSeptenary.uuid !== componentInstanceAlternate.selectDataTableUuid[fieldValueCached];
                });
              }, numericValueQuaternary = 0; numericValueQuaternary < componentInstanceAlternate.selectDataTableUuid.length; numericValueQuaternary++) handleAction(numericValueQuaternary);
            componentInstanceAlternate.selectDataTableUuid = [];
          } else __message.error(componentInstanceAlternate.$t("dataModel.deleteFailed"));
        });
      }
    },
    cancelText: componentInstanceAlternate.$t("displayModel.ConfirmCancel"),
    onCancel: function () {}
  });
}
function onBlackCLK() {
  __vm.$router.push("/DeviceModel/ModbusModel");
}
function alarmCharge(fieldValueCandidate) {
  __vm.alarmStatus = parseInt(fieldValueCandidate);
  var componentInstanceBackup = __vm;
  __nextTick(function () {
    componentInstanceBackup.EditForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function recordCharge(fieldValueCaptured) {
  __vm.recordStatus = parseInt(fieldValueCaptured);
}
function chargeDataRecordType(fieldValueCombined) {
  __vm.DataRecordType = parseInt(fieldValueCombined);
}
const __state: Record<string, DynamicValue> = {
  get isEditRegisterTrue() {return isEditRegisterTrue.value;},
  set isEditRegisterTrue(v: DynamicValue) {isEditRegisterTrue.value = v;},
  get isEditTrue() {return isEditTrue.value;},
  set isEditTrue(v: DynamicValue) {isEditTrue.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get localUpgradeUrl() {return localUpgradeUrl.value;},
  set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get dataRecordExactlyInterval() {return dataRecordExactlyInterval.value;},
  set dataRecordExactlyInterval(v: DynamicValue) {dataRecordExactlyInterval.value = v;},
  get registerGroupListTable() {return registerGroupListTable.value;},
  set registerGroupListTable(v: DynamicValue) {registerGroupListTable.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get ShowRegisterLoading() {return ShowRegisterLoading.value;},
  set ShowRegisterLoading(v: DynamicValue) {ShowRegisterLoading.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get searchText() {return searchText.value;},
  set searchText(v: DynamicValue) {searchText.value = v;},
  get searchInput() {return searchInput.value;},
  set searchInput(v: DynamicValue) {searchInput.value = v;},
  get searchedColumn() {return searchedColumn.value;},
  set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
  get selectDataTableUuid() {return selectDataTableUuid.value;},
  set selectDataTableUuid(v: DynamicValue) {selectDataTableUuid.value = v;},
  get rowSelection() {return rowSelection.value;},
  set rowSelection(v: DynamicValue) {rowSelection.value = v;},
  get registerUUID() {return registerUUID.value;},
  set registerUUID(v: DynamicValue) {registerUUID.value = v;},
  get RegisterVisible() {return RegisterVisible.value;},
  set RegisterVisible(v: DynamicValue) {RegisterVisible.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get RegisterMessageShowLoad() {return RegisterMessageShowLoad.value;},
  set RegisterMessageShowLoad(v: DynamicValue) {RegisterMessageShowLoad.value = v;},
  get json_fields_cn() {return json_fields_cn.value;},
  set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
  get json_meta() {return json_meta.value;},
  set json_meta(v: DynamicValue) {json_meta.value = v;},
  get exportName() {return exportName.value;},
  set exportName(v: DynamicValue) {exportName.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get registerGroupColumns() {return registerGroupColumns.value;},
  set registerGroupColumns(v: DynamicValue) {registerGroupColumns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get dataType() {return dataType.value;},
  set dataType(v: DynamicValue) {dataType.value = v;},
  get registerGroupDataSource() {return registerGroupDataSource.value;},
  set registerGroupDataSource(v: DynamicValue) {registerGroupDataSource.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get EditForm() {return EditForm;},
  get RegisterForm() {return RegisterForm;},
  handleExport: handleExport,
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  handleSearch: handleSearch,
  handleReset: handleReset,
  localUpgradeCharge: localUpgradeCharge,
  onCellChange: onCellChange,
  changeDataType: changeDataType,
  onClose: onClose,
  findDataTableSelectIndex: findDataTableSelectIndex,
  onDataTableSelect: onDataTableSelect,
  onDataTableSelectAll: onDataTableSelectAll,
  addRegister: addRegister,
  edit: edit,
  save: save,
  addRegisterGroup: addRegisterGroup,
  registerGroupList: registerGroupList,
  deleteRegisterGroupRecord: deleteRegisterGroupRecord,
  registerConfig: registerConfig,
  editRegisterConfig: editRegisterConfig,
  registerAddressList: registerAddressList,
  deleteRecord: deleteRecord,
  onBlackCLK: onBlackCLK,
  alarmCharge: alarmCharge,
  recordCharge: recordCharge,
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
isEditRegisterTrue.value = true;
isEditTrue.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + __vm.$route.params.uid;
DataRecordType.value = 0;
dataRecordExactlyInterval.value = 0;
registerGroupListTable.value = true;
error.value = "";
ShowRegisterLoading.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
searchText.value = "";
searchInput.value = null;
searchedColumn.value = "";
selectDataTableUuid.value = [];
rowSelection.value = {
  onSelect: __vm.onDataTableSelect,
  onSelectAll: __vm.onDataTableSelectAll
};
registerUUID.value = "";
RegisterVisible.value = false;
editVisible.value = false;
messageShowLoad.value = false;
RegisterMessageShowLoad.value = false;
json_fields_cn.value = {
  "数据名称": "name",
  "寄存器地址": "registerAddress",
  "权限(ReadOnly,ReadWrite)": "auth",
  "类型": "type",
  "字节序": "ByteOrder",
  "单位": "unit",
  "转换关系": "conversionExpression",
  "是否告警(是,否)": {
    field: "alarm",
    callback: function (itemValue?: DynamicValue) {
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
    callback: function (currentValue?: DynamicValue) {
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
    callback: function (fieldValue?: DynamicValue) {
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
    callback: function (entryValue?: DynamicValue) {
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
};
json_meta.value = [[{
  " key ": " charset ",
  " value ": " utf- 8 "
}]];
exportName.value = "modbus数据模板";
columns.value = [{
  slotName: __vm.$t("dataModel.oidName"),
  scopedSlots: {
    filterDropdown: "filterDropdown",
    filterIcon: "filterIcon",
    customRender: "oidName",
    title: __vm.$t("dataModel.oidName")
  },
  width: "20%",
  dataIndex: "name",
  onFilter: function (toLowerCaseValue?: DynamicValue, recordData?: DynamicValue) {
    return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
  },
  onFilterDropdownVisibleChange: function (dataValue?: DynamicValue) {
    dataValue && setTimeout(function () {
      componentInstance.searchInput.focus();
    }, 0);
  }
}, {
  slotName: __vm.$t("dataModel.modbusModel.RegisterAddress"),
  scopedSlots: {
    customRender: "RegisterAddress",
    title: __vm.$t("dataModel.modbusModel.RegisterAddress")
  },
  width: "20%",
  align: "center",
  dataIndex: "registerAddress"
}, {
  slotName: __vm.$t("dataModel.oidType"),
  scopedSlots: {
    customRender: "oidType",
    title: __vm.$t("dataModel.oidType")
  },
  width: "15%",
  align: "center",
  dataIndex: "type"
}, {
  slotName: __vm.$t("dataModel.oidAuth"),
  scopedSlots: {
    customRender: "oidAuth",
    title: __vm.$t("dataModel.oidAuth")
  },
  width: "15%",
  align: "center",
  dataIndex: "auth"
}, {
  slotName: __vm.$t("dataModel.DataUnit"),
  scopedSlots: {
    customRender: "dataUnit",
    title: __vm.$t("dataModel.DataUnit")
  },
  width: "10%",
  align: "center",
  dataIndex: "unit"
}, {
  title: __vm.$t("dataModel.modelTableOpt"),
  width: "15%",
  scopedSlots: {
    customRender: "action"
  }
}];
registerGroupColumns.value = [{
  slotName: __vm.$t("dataModel.modbusModel.RegisterGroupName"),
  scopedSlots: {
    customRender: "name",
    title: __vm.$t("dataModel.modbusModel.RegisterGroupName")
  },
  width: "10%",
  dataIndex: "name"
}, {
  slotName: __vm.$t("dataModel.modbusModel.RegisterFunction"),
  scopedSlots: {
    customRender: "function",
    title: __vm.$t("dataModel.modbusModel.RegisterFunction")
  },
  width: "10%",
  align: "left",
  dataIndex: "function"
}, {
  slotName: __vm.$t("dataModel.modbusModel.RegisterStartAddress"),
  scopedSlots: {
    customRender: "registerStart",
    title: __vm.$t("dataModel.modbusModel.RegisterStartAddress")
  },
  width: "10%",
  align: "center",
  dataIndex: "registerStart"
}, {
  slotName: __vm.$t("dataModel.modbusModel.RegisterCount"),
  scopedSlots: {
    customRender: "registerCount",
    title: __vm.$t("dataModel.modbusModel.RegisterCount")
  },
  width: "10%",
  align: "center",
  dataIndex: "registerCount"
}, {
  title: __vm.$t("dataModel.modelTableOpt"),
  width: "20%",
  scopedSlots: {
    customRender: "action"
  }
}];
dataSource.value = itemList;
dataType.value = "Short";
registerGroupDataSource.value = [];
selectedRows.value = [];
(EditForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "FloatAccuracy": '2', "dataRecordType": '0', "dataRecordExactlyInterval": '5' });
__onMounted(function () {

});
__onActivated(function () {

});
(() => {
  __vm.registerGroupList();
  __vm.registerGroupListTable = true;
})();
defineExpose(__vm);</script>
<style src="@/styles/views/device/ModbusRegister.css"></style>
