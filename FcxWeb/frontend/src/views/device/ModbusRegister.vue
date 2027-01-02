<template>

<div class="view-modbus-register">
  <template v-if="!(registerGroupListTable)">
    <a-card class="u-min-height-400px">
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
                <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                  <a-table class="ant-table-tbody" :loading="false" :pagination="pagination" row-key="uuid" :row-selection="rowSelection" :columns="columns" :data-source="dataSource">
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
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;oidName&quot;) || column.key === &quot;oidName&quot; || column.dataIndex === &quot;oidName&quot; || column.slotName === &quot;oidName&quot;">
                            <template v-if="searchText&amp;&amp;searchedColumn===column.dataIndex">
                              <span>
                                <template v-for="(item, index) in text.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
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
                                  {{ $t(text) }}</template>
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
                              </a-spin>
                              <div>
                                <a-spin wrapper-class-name="u-z-index-9999-margin-top-neg600px" size="large" :spinning="ShowRegisterLoading" tip="Loading...">
                                  <a-drawer :title="isEditRegisterTrue?$t('dataModel.EditDataModel'):$t('dataModel.modbusModel.add')" :width="720" :open="editVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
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
                                                                                                              <div class="drawer-footer-bar">
                                                                                                                <a-button class="u-margin-right-8px" type="primary" @click="save()">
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
                                                                                                        <a-card class="u-min-height-400px">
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
                                                                                                              <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                                                                                                                <a-table class="ant-table-tbody" :pagination="pagination" row-key="uuid" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                                                                                                                  <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                                                                                                    <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;function&quot;) || column.key === &quot;function&quot; || column.dataIndex === &quot;function&quot; || column.slotName === &quot;function&quot;">
                                                                                                                      <template v-if="1==text">
                                                                                                                        <span>
                                                                                                                          0{{ text }} {{ $t('dataModel.modbusModel.FunctionReadCoils') }}
                                                                                                                        </span>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <template v-if="2==text">
                                                                                                                          <span>
                                                                                                                            0{{ text }} {{ $t('dataModel.modbusModel.FunctionReadDisCrete') }}
                                                                                                                          </span>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                          <template v-if="3==text">
                                                                                                                            <span>
                                                                                                                              0{{ text }} {{ $t('dataModel.modbusModel.FunctionReadHoldingRegisters') }}
                                                                                                                            </span>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                            <template v-if="4==text">
                                                                                                                              <span>
                                                                                                                                0{{ text }} {{ $t('dataModel.modbusModel.FunctionReadInputRegisters') }}
                                                                                                                              </span>
                                                                                                                            </template>
                                                                                                                          </template>
                                                                                                                        </template>
                                                                                                                      </template>
                                                                                                                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                                                                                                      <div class="editable-row-operations">
                                                                                                                        <span>
                                                                                                                          <a @click="editRegisterConfig(record)">
                                                                                                                            <AppIcon name="edit">
                                                                                                                            </AppIcon>
                                                                                                                            {{ $t('dataModel.modbusModel.edit') }}</a>
                                                                                                                          </span>
                                                                                                                          <a-divider type="vertical">
                                                                                                                          </a-divider>
                                                                                                                          <span>
                                                                                                                            <a @click="registerConfig(record.uuid)">
                                                                                                                              <AppIcon name="caret-right">
                                                                                                                              </AppIcon>
                                                                                                                              {{ $t('dataModel.modbusModel.RegisterGroupConfig') }}</a>
                                                                                                                            </span>
                                                                                                                            <a-divider type="vertical">
                                                                                                                            </a-divider>
                                                                                                                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRegisterGroupRecord(record.uuid)">
                                                                                                                              <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                                                                                                              </AppIcon></template>
                                                                                                                              <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                                                                                                              </AppIcon>
                                                                                                                              <a class="u-color-eb2f96">
                                                                                                                                {{ $t('dataModel.delete') }}</a>
                                                                                                                              </a-popconfirm>
                                                                                                                            </div>
                                                                                                                                    </template>
                                                                                                                    </template>
                                                                                                                    
                                                                                                                        </a-table>
                                                                                                                      </a-spin>
                                                                                                                    </a-card>
                                                                                                                  </template>
                                                                                                                  <a-modal size="large" :bodyStyle="{width:'800px',height:'210px'}" :title="isEditTrue?$t('dataModel.modbusModel.EditRegisterGroup'):$t('dataModel.modbusModel.RegisterGroup')" v-model:open="RegisterVisible">
                                                                                                                    <template #footer>
                                                                                                                      <div>
                                                                                                                        <a-button type="primary" key="submit" @click="addRegisterGroup">
                                                                                                                          {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                                                                          <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                                                                            {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <a-form ref="__form_ref_RegisterForm" :model="RegisterForm.model"  layout="vertical" @submit="addRegisterGroup">
                                                                                                                          <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
import { useDeviceModbusRegisterLogic } from "@/features/device/modbus/ModbusRegisterLogic";
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { typeOfValue } from "@/utils/common/collection";
import * as modbusApi from "@/api/services/ModbusApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "ModbusModelRegister" });
const __emitDecl = defineEmits([]);
const {__getPath, itemList, __route, __router, __t, __te, __locale, __vuex, __form_ref_EditForm, __form_ref_RegisterForm, EditForm, RegisterForm, isEditRegisterTrue, isEditTrue, pagination, localUpgradeUrl, DataRecordType, dataRecordExactlyInterval, registerGroupListTable, error, ShowRegisterLoading, alarmStatus, recordStatus, searchText, searchInput, searchedColumn, selectDataTableUuid, rowSelection, registerUUID, RegisterVisible, editVisible, messageShowLoad, RegisterMessageShowLoad, json_fields_cn, json_meta, exportName, columns, registerGroupColumns, dataSource, dataType, registerGroupDataSource, selectedRows, handleExport, isSpec, isValidateTxtNonSpec, handleSearch, handleReset, localUpgradeCharge, onCellChange, changeDataType, onClose, findDataTableSelectIndex, onDataTableSelect, onDataTableSelectAll, addRegister, edit, save, addRegisterGroup, registerGroupList, deleteRegisterGroupRecord, registerConfig, editRegisterConfig, registerAddressList, deleteRecord, onBlackCLK, alarmCharge, recordCharge, chargeDataRecordType, refsList, refs, __i18nProxy, state} = useDeviceModbusRegisterLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/device/ModbusRegister.css"></style>
