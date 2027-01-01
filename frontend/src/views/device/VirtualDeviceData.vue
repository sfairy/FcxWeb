<template>

<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <AppIcon name="plus">
        </AppIcon>
        {{ $t('dataModel.RESTFulData.AddModelData') }}</a-button>
        <a-button type="link" @click="handleExport">
          <AppIcon name="export">
          </AppIcon>
          {{ $t('dataModel.export') }}</a-button>
          <a-upload accept=".xlsx" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
            <a-button type="link">
              <AppIcon name="import">
              </AppIcon>
              {{ $t('dataModel.import') }}</a-button>
            </a-upload>
            <a-button type="default" @click="onBlackCLK()">
              <AppIcon name="backward">
              </AppIcon>
              {{ $t('dataModel.opcuaModel.Back') }}</a-button>
            </a-space>
            <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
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
                            <template #NodeIDDataType="slotScope">
                              <template v-if="1==slotScope">
                                <span>
                                  Boolean</span>
                                </template>
                                <template v-else>
                                  <template v-if="2==slotScope">
                                    <span>
                                      SByte</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="3==slotScope">
                                        <span>
                                          Byte</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="4==slotScope">
                                            <span>
                                              Int16</span>
                                            </template>
                                            <template v-else>
                                              <template v-if="5==slotScope">
                                                <span>
                                                  UInt16</span>
                                                </template>
                                                <template v-else>
                                                  <template v-if="6==slotScope">
                                                    <span>
                                                      Int32</span>
                                                    </template>
                                                    <template v-else>
                                                      <template v-if="7==slotScope">
                                                        <span>
                                                          UInt32</span>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="8==slotScope">
                                                            <span>
                                                              Int64</span>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="9==slotScope">
                                                                <span>
                                                                  UInt64</span>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="10==slotScope">
                                                                    <span>
                                                                      Float</span>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="11==slotScope">
                                                                        <span>
                                                                          Double</span>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="12==slotScope">
                                                                            <span>
                                                                              String</span>
                                                                            </template>
                                                                          </template>
                                                                        </template>
                                                                      </template>
                                                                    </template>
                                                                  </template>
                                                                </template>
                                                              </template>
                                                            </template>
                                                          </template>
                                                        </template>
                                                      </template>
                                                    </template>
                                                    <template #auth="slotScope">
                                                      <template v-if="'ReadOnly'==slotScope">
                                                        <span>
                                                          ReadOnly</span>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="'ReadWrite'==slotScope">
                                                            <span>
                                                              ReadWrite</span>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="'WriteOnly'==slotScope">
                                                                <span>
                                                                  WriteOnly</span>
                                                                </template>
                                                              </template>
                                                            </template>
                                                          </template>
                                                          <template #action="slotScope, slotData">
                                                            <div class="editable-row-operations">
                                                              <span>
                                                                <a @click="edit(slotData)">
                                                                  <AppIcon name="edit">
                                                                  </AppIcon>
                                                                  {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                                                </span>
                                                                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.uuid,slotData.muid)">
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
                                                        <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :open="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                                          <a-spin style="padding: 1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                                            <a-form ref="__form_ref_RegisterForm" :model="RegisterForm.model"  layout="vertical" @submit="AddNodeId">
                                                              <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                                              </a-alert>
                                                              <a-row :gutter="16">
                                                                <a-col :span="12">
                                                                  <a-form-item :name="'NodeIDName'" :rules="[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDName')">
                                                                    <a-input v-model:value="RegisterForm.model['NodeIDName']" autocomplete="autocomplete" >
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                                <a-col style="display: none" :span="12">
                                                                  <a-form-item :name="'NodeIDPath'" :rules="[{required:false,message:$t('dataModel.opcuaModel.NodeIDPath'),whitespace:true}]" :label="$t('dataModel.RESTFulData.NodeIDPath')">
                                                                    <a-input v-model:value="RegisterForm.model['NodeIDPath']" autocomplete="autocomplete" >
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                                <a-col :span="12">
                                                                  <a-form-item :name="'NodeIDDataType'" :rules="[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                                    <a-select v-model:value="RegisterForm.model['NodeIDDataType']" class="DataType" autocomplete="autocomplete" >
                                                                      <a-select-option value="1">
                                                                        Boolean</a-select-option>
                                                                        <a-select-option value="3">
                                                                          Byte</a-select-option>
                                                                          <a-select-option value="4">
                                                                            Int16</a-select-option>
                                                                            <a-select-option value="5">
                                                                              UInt16</a-select-option>
                                                                              <a-select-option value="6">
                                                                                Int32</a-select-option>
                                                                                <a-select-option value="7">
                                                                                  UInt32</a-select-option>
                                                                                  <a-select-option value="8">
                                                                                    Int64</a-select-option>
                                                                                    <a-select-option value="9">
                                                                                      UInt64</a-select-option>
                                                                                      <a-select-option value="10">
                                                                                        Float</a-select-option>
                                                                                        <a-select-option value="11">
                                                                                          Double</a-select-option>
                                                                                          <a-select-option value="12">
                                                                                            String</a-select-option>
                                                                                          </a-select>
                                                                                        </a-form-item>
                                                                                      </a-col>
                                                                                      <a-col :span="12">
                                                                                        <a-form-item :name="'NodeIDAccessLevel'" :rules="[{required:true,message:$t('dataModel.opcuaModel.NodeIDAccessLevel'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDAccessLevel')">
                                                                                          <a-select v-model:value="RegisterForm.model['NodeIDAccessLevel']" class="DataType" autocomplete="autocomplete" >
                                                                                            <a-select-option value="ReadOnly">
                                                                                              ReadOnly</a-select-option>
                                                                                              <a-select-option value="ReadWrite">
                                                                                                ReadWrite</a-select-option>
                                                                                                <a-select-option value="WriteOnly">
                                                                                                  WriteOnly</a-select-option>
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
                                                                                                    <a-input v-model:value="RegisterForm.model['ConversionExpression']" autocomplete="autocomplete" >
                                                                                                    </a-input>
                                                                                                  </a-tooltip>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                              <a-col :span="12">
                                                                                                <a-form-item :name="'dataUnit'" :rules="[{required:false,message:$t('dataModel.editData.dataUnit')}]" :label="$t('dataModel.editData.dataUnit')">
                                                                                                  <a-input v-model:value="RegisterForm.model['dataUnit']" autocomplete="autocomplete" >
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
                                                                                                      <a-select v-model:value="RegisterForm.model['dataAlarm']" autocomplete="autocomplete"  @change="alarmCharge">
                                                                                                        <a-select-option value="1">
                                                                                                          {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                          <a-select-option value="0">
                                                                                                            {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                          </a-select>
                                                                                                        </a-tooltip>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                    <template v-if="!(alarmStatus)">
                                                                                                      <a-col :span="12">
                                                                                                        <a-form-item :name="'dataRecord'" :rules="[{required:true,message:$t('dataModel.editData.dataRecord')}]" :label="$t('dataModel.editData.dataRecord')">
                                                                                                          <a-select v-model:value="RegisterForm.model['dataRecord']" autocomplete="autocomplete"  @change="recordCharge">
                                                                                                            <a-select-option value="1" selectd="">
                                                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                              <a-select-option value="0">
                                                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                              </a-select>
                                                                                                            </a-form-item>
                                                                                                          </a-col>
                                                                                                        </template>
                                                                                                        <template v-if="alarmStatus">
                                                                                                          <div>
                                                                                                            <a-col :span="12">
                                                                                                              <a-form-item :name="'AlarmLevel'" :rules="[{required:true,message:$t('dataModel.AlarmLevel')}]" :label="$t('dataModel.AlarmLevel')">
                                                                                                                <a-select v-model:value="RegisterForm.model['AlarmLevel']" autocomplete="autocomplete" >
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
                                                                                                                          <a-input v-model:value="RegisterForm.model['AlarmMessage']" autocomplete="autocomplete" >
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                      <a-col :span="12">
                                                                                                                        <a-form-item :name="'AlarmClearMessage'" :rules="[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]" :label="$t('dataModel.editData.AlarmClearMessage')">
                                                                                                                          <a-input v-model:value="RegisterForm.model['AlarmClearMessage']" autocomplete="autocomplete" >
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                    </div>
                                                                                                                  </template>
                                                                                                                  <template v-else>
                                                                                                                    <div>
                                                                                                                      <template v-if="recordStatus">
                                                                                                                        <a-col :span="12">
                                                                                                                          <a-form-item :name="'dataRecordType'" :rules="[{required:true,message:$t('dataModel.dataRecordType')}]" :label="$t('dataModel.dataRecordType')">
                                                                                                                            <a-select v-model:value="RegisterForm.model['dataRecordType']" autocomplete="autocomplete"  @change="chargeDataRecordType">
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
                                                                                                                                    <a-input v-model:value="RegisterForm.model['dataRecordChargeValue']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                                                                                    </a-input>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-col>
                                                                                                                              </template>
                                                                                                                              <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                                                <a-col :span="12">
                                                                                                                                  <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                                    <a-input-number v-model:value="RegisterForm.model['dataRecordTime']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                                                                                    </a-input-number>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-col>
                                                                                                                              </template>
                                                                                                                            </div>
                                                                                                                          </template>
                                                                                                                        </a-row>
                                                                                                                        <a-row :gutter="16">
                                                                                                                          <a-col :span="24">
                                                                                                                            <a-form-item :name="'NodeIDDec'" :rules="[{required:false,message:$t('dataModel.opcuaModel.NodeIDDec'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDDec')">
                                                                                                                              <a-textarea v-model:value="RegisterForm.model['NodeIDDec']" autocomplete="autocomplete" >
                                                                                                                              </a-textarea>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </a-row>
                                                                                                                      </a-form>
                                                                                                                    </a-spin>
                                                                                                                    <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                                                                                      <template v-if="isEdit">
                                                                                                                        <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="save">
                                                                                                                          {{ $t('component.deviceDataModel.Edit') }}</a-button>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                          <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="AddNodeId">
                                                                                                                            {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                                                                          </template>
                                                                                                                          <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                                                                            {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                                                                          </div>
                                                                                                                        </a-drawer>
                                                                                                                      </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { typeOfValue } from "@/utils/common/collection";
import * as virtualDeviceApi from "@/api/services/VirtualDeviceApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "VirtualDeviceDataList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var itemList: DynamicValue[] = [];
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_RegisterForm = __ref(null);
const __form_ref_EditForm = __ref(null);
const RegisterForm = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const isEdit = __ref(undefined);
const pagination = __ref(undefined);
const localUpgradeUrl = __ref(undefined);
const DataRecordType = __ref(undefined);
const registerGroupListTable = __ref(undefined);
const error = __ref(undefined);
const NodeIDAccessLevel = __ref(undefined);
const ShowRegisterLoading = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const searchText = __ref(undefined);
const searchInput = __ref(undefined);
const searchedColumn = __ref(undefined);
const selectDataTableUuid = __ref(undefined);
const rowSelection = __ref(undefined);
const RegisterVisible = __ref(undefined);
const editVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const RegisterMessageShowLoad = __ref(undefined);
const exportName = __ref(undefined);
const json_fields_cn = __ref(undefined);
const registerGroupColumns = __ref(undefined);
const dataSource = __ref(undefined);
const registerGroupDataSource = __ref(undefined);
const selectedRows = __ref(undefined);
function handleExport() {
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return localValue = componentInstanceSecondary.registerGroupDataSource.map(function (entryItem?: DynamicValue) {
            var resultRecord: DynamicValue = {};
            for (var currentValueSecondary in componentInstanceSecondary.json_fields_cn) {
              var localValue2Value = componentInstanceSecondary.json_fields_cn[currentValueSecondary];
              if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
                  var memberValue = entryItem[localValue2Value.field];
                  resultRecord[currentValueSecondary] = localValue2Value.callback ? localValue2Value.callback(memberValue) : memberValue;
                }
              }
            }
            return resultRecord["模型类型(勿修改)"] = 480, resultRecord;
          }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstanceSecondary.json_fields_cn, componentInstanceSecondary.exportName, "", false);
        case 3:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))();
}
function beforeUpload() {
  __message.loading({
    content: sfcVm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    loadingKey: "updatable",
    duration: 0
  });
}
function localUpgradeCharge(fileValue) {
  if (sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.importSuccess")), sfcVm.RESTFulDataList()) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else {
    if ("uploading" === fileValue.file.status) return;
  }
  sfcVm.messageShowLoad = false;
}
function getDataTypeText(optionValue) {
  return ({
    1: "Boolean",
    2: "SByte",
    3: "Byte",
    4: "Int16",
    5: "UInt16",
    6: "Int32",
    7: "UInt32",
    8: "Int64",
    9: "UInt64",
    10: "Float",
    11: "Double",
    12: "String"
  } as Record<string, DynamicValue>)[optionValue && optionValue.toString()] || optionValue;
}
function getYesNoText(inputValue) {
  return parseInt(inputValue, 10) === 1 ? "是" : "否";
}
function getAlarmLevelText(resultValue) {
  return ({
    0: "提示",
    1: "次要",
    2: "重要",
    3: "严重",
    4: "致命"
  } as Record<string, DynamicValue>)[parseInt(resultValue, 10)] || "提示";
}
function getRecordTypeText(selectedValue) {
  return ({
    0: "变化存储",
    1: "定时存储",
    2: "即时存储"
  } as Record<string, DynamicValue>)[parseInt(selectedValue, 10)] || "变化存储";
}
function isSpec(cellValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(cellValue);
}
function isValidateTxtNonSpec(rowValue, charAtValue, payloadValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    sfcVm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? payloadValue(new Error(sfcVm.$t("status.noSpecialCharOrSpace"))) : payloadValue();
  } else payloadValue();
}
function handleSearch(fieldValueTertiary, fieldValueQuaternary, fieldValueQuinary) {
  fieldValueQuaternary();
  sfcVm.searchText = fieldValueTertiary[0];
  sfcVm.searchedColumn = fieldValueQuinary;
}
function handleReset(fieldValueSenary) {
  fieldValueSenary();
  sfcVm.searchText = "";
}
function chargeDataRecordType(fieldValueSeptenary) {
  sfcVm.DataRecordType = parseInt(fieldValueSeptenary);
}
function onClose() {
  sfcVm.RegisterVisible = false;
}
function edit(recordItem) {
  var componentInstanceTertiary = sfcVm;
  sfcVm.isEdit = true;
  sfcVm.RegisterVisible = true;
  sfcVm.editingKey = recordItem.uuid;
  sfcVm.alarmStatus = recordItem.alarm;
  sfcVm.recordStatus = recordItem.record;
  sfcVm.ShowRegisterLoading = true;
  sfcVm.DataRecordType = recordItem.RecordType;
  recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
  setTimeout(function () {
    componentInstanceTertiary.RegisterForm.setFieldsValue({
      NodeIDName: recordItem.name,
      NodeIDPath: recordItem.NodeIDPath,
      NodeIDDataType: recordItem.type,
      NodeIDAccessLevel: recordItem.auth,
      dataUnit: recordItem.unit,
      ConversionExpression: recordItem.conversionExpression
    });
    recordItem.alarm == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
      dataAlarm: recordItem.alarm.toString(),
      AlarmLevel: recordItem.alarmLevel.toString(),
      dataRecord: recordItem.record.toString(),
      AlarmMessage: recordItem.AlarmMessage,
      AlarmClearMessage: recordItem.AlarmClearMessage
    }) : recordItem.record == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
      dataAlarm: recordItem.alarm.toString(),
      dataRecord: recordItem.record.toString(),
      dataRecordType: recordItem.RecordType.toString(),
      dataRecordChargeValue: recordItem.RecordDataCharge.toString(),
      dataRecordTime: recordItem.recordInterval.toString()
    }) : componentInstanceTertiary.RegisterForm.setFieldsValue({
      dataRecord: recordItem.record.toString(),
      dataAlarm: recordItem.alarm.toString()
    });
    componentInstanceTertiary.ShowRegisterLoading = false;
  }, 500);
  sfcVm.editVisible = true;
}
function save() {
  var componentInstanceQuaternary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (fieldValueOctonary?: DynamicValue) {
    if (!fieldValueOctonary) {
      var uuidRecord: Record<string, DynamicValue> = {
        uuid: componentInstanceQuaternary.editingKey,
        muid: componentInstanceQuaternary.$route.params.uid,
        data: {
          name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
          NodeIDPath: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDPath"),
          auth: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
          type: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDataType"),
          unit: componentInstanceQuaternary.RegisterForm.getFieldValue("dataUnit"),
          conversionExpression: componentInstanceQuaternary.RegisterForm.getFieldValue("ConversionExpression"),
          alarm: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataAlarm")),
          record: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecord")),
          Description: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDec")
        }
      };
      uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmClearMessage"));
      uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
      var currentValueTertiary = componentInstanceQuaternary;
      virtualDeviceApi.editVirtualDeviceData(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(currentValueTertiary.registerGroupDataSource),
            memberValueSecondary = computedValue.filter(function (entryItemSecondary?: DynamicValue) {
              return currentValueTertiary.editingKey === entryItemSecondary.uuid;
            })[0];
          memberValueSecondary && (memberValueSecondary.name = currentValueTertiary.RegisterForm.getFieldValue("NodeIDName"), memberValueSecondary.NodeIDPath = currentValueTertiary.RegisterForm.getFieldValue("NodeIDPath"), memberValueSecondary.auth = currentValueTertiary.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValueSecondary.type = currentValueTertiary.RegisterForm.getFieldValue("NodeIDDataType"), memberValueSecondary.unit = currentValueTertiary.RegisterForm.getFieldValue("dataUnit"), memberValueSecondary.conversionExpression = currentValueTertiary.RegisterForm.getFieldValue("ConversionExpression"), memberValueSecondary.alarm = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataAlarm")), memberValueSecondary.alarmLevel = parseInt(currentValueTertiary.RegisterForm.getFieldValue("AlarmLevel")), memberValueSecondary.AlarmMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmMessage"), memberValueSecondary.AlarmClearMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmClearMessage"), memberValueSecondary.record = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecord")), memberValueSecondary.RecordType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordType")), memberValueSecondary.recordInterval = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordTime")), memberValueSecondary.RecordDataCharge = currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", currentValueTertiary.registerGroupDataSource = computedValue);
          __message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
          currentValueTertiary.RegisterVisible = false;
        } else response.data.code == 2001 ? __message.error(currentValueTertiary.$t("dataModel.RESTFulData.RegisterExist")) : __message.error(currentValueTertiary.$t("dataModel.saveFailed"));
      });
    }
  });
}
function RESTFulDataList() {
  sfcVm.messageShowLoad = true;
  var muidRecord: Record<string, DynamicValue> = {
    muid: sfcVm.$route.params.uid
  };
  sfcVm.RegisterVisible = false;
  var componentInstanceQuinary = sfcVm;
  componentInstanceQuinary.registerGroupDataSource = [];
  virtualDeviceApi.getVirtualDeviceDataList(muidRecord).then(function (responseSecondary?: DynamicValue) {
    componentInstanceQuinary.messageShowLoad = false;
    responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
  }).catch(function () {
    componentInstanceQuinary.messageShowLoad = false;
    __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  var componentInstanceSenary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (fieldValueNonary?: DynamicValue) {
    if (!fieldValueNonary) {
      componentInstanceSenary.messageShowLoad = true;
      var muidRecordSecondary: Record<string, DynamicValue> = {
        muid: componentInstanceSenary.$route.params.uid,
        modeltype: 3,
        name: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDName"),
        NodeIDPath: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDPath"),
        auth: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
        type: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDataType"),
        unit: componentInstanceSenary.RegisterForm.getFieldValue("dataUnit"),
        conversionExpression: componentInstanceSenary.RegisterForm.getFieldValue("ConversionExpression"),
        alarm: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataAlarm")),
        alarmLevel: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("AlarmLevel")),
        AlarmMessage: componentInstanceSenary.RegisterForm.getFieldValue("AlarmMessage"),
        AlarmClearMessage: componentInstanceSenary.RegisterForm.getFieldValue("AlarmClearMessage"),
        record: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecord")),
        RecordType: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecordType")) : 0,
        recordInterval: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecordTime")) : 0,
        RecordDataCharge: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
        Description: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDec")
      };
      componentInstanceSenary.RegisterVisible = false;
      var currentValueQuaternary = componentInstanceSenary;
      virtualDeviceApi.addVirtualDeviceData(muidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
        currentValueQuaternary.messageShowLoad = false;
        responseTertiary.data.code == 2002 ? (currentValueQuaternary.RESTFulDataList(), __message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? __message.error(currentValueQuaternary.$t("dataModel.RESTFulData.RegisterExist")) : __message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
      }).catch(function () {
        currentValueQuaternary.messageShowLoad = false;
        __message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(fieldValueDenary, fieldValueAuxiliary) {
  var componentInstanceSeptenary = sfcVm,
    uuidRecordSecondary: Record<string, DynamicValue> = {
      uuid: fieldValueDenary,
      muid: fieldValueAuxiliary
    };
  virtualDeviceApi.delVirtualDeviceData(uuidRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 200 ? (__message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.RESTFulDataList()) : __message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  sfcVm.$router.push("/DeviceModel/VirtualDevice");
}
function alarmCharge(fieldValueAlternate) {
  sfcVm.alarmStatus = parseInt(fieldValueAlternate);
  var componentInstanceOctonary = sfcVm;
  __nextTick(function () {
    componentInstanceOctonary.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function recordCharge(fieldValueBackup) {
  sfcVm.recordStatus = parseInt(fieldValueBackup);
}
const __state: Record<string, DynamicValue> = {
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get localUpgradeUrl() {return localUpgradeUrl.value;},
  set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get registerGroupListTable() {return registerGroupListTable.value;},
  set registerGroupListTable(v: DynamicValue) {registerGroupListTable.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get NodeIDAccessLevel() {return NodeIDAccessLevel.value;},
  set NodeIDAccessLevel(v: DynamicValue) {NodeIDAccessLevel.value = v;},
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
  get RegisterVisible() {return RegisterVisible.value;},
  set RegisterVisible(v: DynamicValue) {RegisterVisible.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get RegisterMessageShowLoad() {return RegisterMessageShowLoad.value;},
  set RegisterMessageShowLoad(v: DynamicValue) {RegisterMessageShowLoad.value = v;},
  get exportName() {return exportName.value;},
  set exportName(v: DynamicValue) {exportName.value = v;},
  get json_fields_cn() {return json_fields_cn.value;},
  set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
  get registerGroupColumns() {return registerGroupColumns.value;},
  set registerGroupColumns(v: DynamicValue) {registerGroupColumns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get registerGroupDataSource() {return registerGroupDataSource.value;},
  set registerGroupDataSource(v: DynamicValue) {registerGroupDataSource.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get RegisterForm() {return RegisterForm;},
  get EditForm() {return EditForm;},
  handleExport: handleExport,
  beforeUpload: beforeUpload,
  localUpgradeCharge: localUpgradeCharge,
  getDataTypeText: getDataTypeText,
  getYesNoText: getYesNoText,
  getAlarmLevelText: getAlarmLevelText,
  getRecordTypeText: getRecordTypeText,
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  handleSearch: handleSearch,
  handleReset: handleReset,
  chargeDataRecordType: chargeDataRecordType,
  onClose: onClose,
  edit: edit,
  save: save,
  RESTFulDataList: RESTFulDataList,
  AddNodeId: AddNodeId,
  deleteRecord: deleteRecord,
  onBlackCLK: onBlackCLK,
  alarmCharge: alarmCharge,
  recordCharge: recordCharge
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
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
isEdit.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + sfcVm.$route.params.uid;
DataRecordType.value = 0;
registerGroupListTable.value = true;
error.value = "";
NodeIDAccessLevel.value = [];
ShowRegisterLoading.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
searchText.value = "";
searchInput.value = null;
searchedColumn.value = "";
selectDataTableUuid.value = [];
rowSelection.value = {
  onSelect: sfcVm.onDataTableSelect,
  onSelectAll: sfcVm.onDataTableSelectAll
};
RegisterVisible.value = false;
editVisible.value = false;
messageShowLoad.value = false;
RegisterMessageShowLoad.value = false;
exportName.value = "VirtualDeviceDataModel";
json_fields_cn.value = {
  "数据名称": "name",
  "数据类型": {
    field: "type",
    callback: function (fieldValueSecondary?: DynamicValue) {
      return componentInstance.getDataTypeText(fieldValueSecondary);
    }
  },
  "读写权限": "auth",
  "数据单位": "unit",
  "转换表达式": "conversionExpression",
  "是否告警": {
    field: "alarm",
    callback: function (itemValue?: DynamicValue) {
      return componentInstance.getYesNoText(itemValue);
    }
  },
  "告警等级": {
    field: "alarmLevel",
    callback: function (currentValue?: DynamicValue) {
      return componentInstance.getAlarmLevelText(currentValue);
    }
  },
  "告警显示信息": "AlarmMessage",
  "告警消除信息": "AlarmClearMessage",
  "是否存储": {
    field: "record",
    callback: function (fieldValue?: DynamicValue) {
      return componentInstance.getYesNoText(fieldValue);
    }
  },
  "存储类型(变化存储、定时存储、即时存储)": {
    field: "RecordType",
    callback: function (entryValue?: DynamicValue) {
      return componentInstance.getRecordTypeText(entryValue);
    }
  },
  "定时时间": "recordInterval",
  "变化值": "RecordDataCharge",
  "描述": "Description",
  "模型类型(勿修改)": "modeltype",
  "数据ID(勿修改，留空即可新增)": "uuid"
};
registerGroupColumns.value = [{
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    filterDropdown: "filterDropdown",
    filterIcon: "filterIcon",
    customRender: "oidName",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDName")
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
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDDataType"),
  scopedSlots: {
    customRender: "NodeIDDataType",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDDataType")
  },
  width: "10%",
  align: "center",
  dataIndex: "type"
}, {
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
  scopedSlots: {
    customRender: "NodeIDAccessLevel",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDAccessLevel")
  },
  width: "15%",
  align: "center",
  dataIndex: "auth"
}, {
  title: sfcVm.$t("dataModel.modelTableOpt"),
  width: "15%",
  scopedSlots: {
    customRender: "action"
  }
}];
dataSource.value = itemList;
registerGroupDataSource.value = [];
selectedRows.value = [];
(RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "dataRecordType": '0' });
__onMounted(function () {

});
__onActivated(function () {

});
(() => {
  sfcVm.RESTFulDataList();
  sfcVm.registerGroupListTable = true;
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/device/VirtualDeviceData.css"></style>
