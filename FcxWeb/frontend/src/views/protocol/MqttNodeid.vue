<template>

<div class="view-mqtt-nodeid">
  <a-card class="u-min-height-400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <AppIcon name="plus">
        </AppIcon>
        {{ $t('dataModel.opcuaModel.AddData') }}</a-button>
        <a-button type="default" @click="onBlackCLK()">
          <AppIcon name="backward">
          </AppIcon>
          {{ $t('dataModel.opcuaModel.Back') }}</a-button>
          <a-button type="link" @click="handleExport">
            <AppIcon name="export">
            </AppIcon>
            {{ $t('dataModel.export') }}</a-button>
            <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
              <a-button type="link">
                <AppIcon name="import">
                </AppIcon>
                {{ $t('dataModel.import') }}</a-button>
              </a-upload>
            </a-space>
            <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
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
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;name&quot;) || column.key === &quot;name&quot; || column.dataIndex === &quot;name&quot; || column.slotName === &quot;name&quot;">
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
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;NodeIDDataType&quot;) || column.key === &quot;NodeIDDataType&quot; || column.dataIndex === &quot;NodeIDDataType&quot; || column.slotName === &quot;NodeIDDataType&quot;">
                              <template v-if="1==text">
                                <span>
                                  Boolean</span>
                                </template>
                                <template v-else>
                                  <template v-if="2==text">
                                    <span>
                                      Int</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="3==text">
                                        <span>
                                          Float</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="4==text">
                                            <span>
                                              Double</span>
                                            </template>
                                            <template v-else>
                                              <template v-if="5==text">
                                                <span>
                                                  String</span>
                                                </template>
                                              </template>
                                            </template>
                                          </template>
                                        </template>
                                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;auth&quot;) || column.key === &quot;auth&quot; || column.dataIndex === &quot;auth&quot; || column.slotName === &quot;auth&quot;">
                                        <template v-if="'ReadOnly'==text">
                                          <span>
                                            ReadOnly</span>
                                          </template>
                                          <template v-else>
                                            <template v-if="'ReadWrite'==text">
                                              <span>
                                                ReadWrite</span>
                                              </template>
                                              <template v-else>
                                                <template v-if="'WriteOnly'==text">
                                                  <span>
                                                    WriteOnly</span>
                                                  </template>
                                                </template>
                                              </template>
                                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                              <div class="editable-row-operations">
                                                <span>
                                                  <a @click="edit(record)">
                                                    <AppIcon name="edit">
                                                    </AppIcon>
                                                    {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                                  </span>
                                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record.uuid,record.muid)">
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
                                          <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :open="RegisterVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
                                            <a-spin wrapper-class-name="u-padding-1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                              <a-form ref="__form_ref_RegisterForm" :model="RegisterForm.model"  layout="vertical" @submit="AddNodeId">
                                                <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                                </a-alert>
                                                <a-row :gutter="16">
                                                  <a-col :span="12">
                                                    <a-form-item :name="'NodeIDName'" :rules="[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDName')">
                                                      <a-input v-model:value="RegisterForm.model['NodeIDName']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="12">
                                                    <a-form-item :name="'Identifier'" :rules="[{required:true,message:$t('dataModel.opcuaModel.Identifier'),whitespace:true}]" :label="$t('dataModel.opcuaModel.Identifier')">
                                                      <a-input v-model:value="RegisterForm.model['Identifier']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="12">
                                                    <a-form-item :name="'NodeIDDataType'" :rules="[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                      <a-select v-model:value="RegisterForm.model['NodeIDDataType']" class="DataType" autocomplete="autocomplete" >
                                                        <a-select-option value="1">
                                                          Boolean</a-select-option>
                                                          <a-select-option value="2">
                                                            Int</a-select-option>
                                                            <a-select-option value="3">
                                                              Float</a-select-option>
                                                              <a-select-option value="4">
                                                                Double</a-select-option>
                                                                <a-select-option value="5">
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
                                                                                                          <a-input class="u-width-100pct" v-model:value="RegisterForm.model['dataRecordChargeValue']" :min="1" autocomplete="autocomplete" >
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                      <a-col :span="12">
                                                                                                        <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                          <a-input-number class="u-width-100pct" v-model:value="RegisterForm.model['dataRecordTime']" :min="1" autocomplete="autocomplete" >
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
                                                                                          <div class="drawer-footer-bar">
                                                                                            <template v-if="isEdit">
                                                                                              <a-button class="u-margin-right-8px" type="primary" key="submit" @click="save">
                                                                                                {{ $t('component.deviceDataModel.Edit') }}</a-button>
                                                                                              </template>
                                                                                              <template v-else>
                                                                                                <a-button class="u-margin-right-8px" type="primary" key="submit" @click="AddNodeId">
                                                                                                  {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                                                </template>
                                                                                                <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                                                  {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                                                </div>
                                                                                              </a-drawer>
                                                                                            </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm as __confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { typeOfValue } from "@/utils/common/collection";
import * as mqttApi from "@/api/services/MqttApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "MQTTModelNodeID" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var itemList: DynamicValue[] = [];
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_RegisterForm = __ref(null);
const __form_ref_EditForm = __ref(null);
const RegisterForm = createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
const EditForm = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const isEdit = __ref(undefined);
const pagination = __ref(undefined);
const json_fields_cn = __ref(undefined);
const json_meta = __ref(undefined);
const exportName = __ref(undefined);
const localUpgradeUrl = __ref(undefined);
const DataRecordType = __ref(undefined);
const importUrl = __ref(undefined);
const registerGroupListTable = __ref(undefined);
const error = __ref(undefined);
const NodeIDAccessLevel = __ref(undefined);
const ShowRegisterLoading = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const selectDataTableUuid = __ref(undefined);
const searchText = __ref(undefined);
const searchInput = __ref(undefined);
const searchedColumn = __ref(undefined);
const rowSelection = __ref(undefined);
const RegisterVisible = __ref(undefined);
const editVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const RegisterMessageShowLoad = __ref(undefined);
const registerGroupColumns = __ref(undefined);
const dataSource = __ref(undefined);
const registerGroupDataSource = __ref(undefined);
const selectedRows = __ref(undefined);
function handleExport() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return localValue = state.registerGroupDataSource.map(function (entryItem?: DynamicValue) {
            var resultRecord: DynamicValue = {};
            for (var fieldValue in state.json_fields_cn) {
              var localValue2Value = state.json_fields_cn[fieldValue];
              if ("string" == typeof localValue2Value) resultRecord[fieldValue] = entryItem[localValue2Value];else {
                if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
                  var memberValue = entryItem[localValue2Value.field];
                  localValue2Value.callback ? resultRecord[fieldValue] = localValue2Value.callback(memberValue) : resultRecord[fieldValue] = memberValue;
                }
              }
            }
            return resultRecord;
          }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, state.json_fields_cn, state.exportName, "", false);
        case 3:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))();
}
function beforeUpload() {
  message.loading({
    content: state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    loadingKey: "updatable",
    duration: 0
  });
}
function isSpec(optionValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(optionValue);
}
function isValidateTxtNonSpec(inputValue, charAtValue, resultValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValue2 = charAtValue.charAt(0);
    state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? resultValue(new Error(state.$t("status.noSpecialCharOrSpace"))) : resultValue();
  } else resultValue();
}
function localUpgradeCharge(fileValue) {
  if (state.dataSource = [], state.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    message.destroy();
    responseValue.Code == 0 ? (message.success("".concat(fileValue.file.name, " ") + state.$t("dataModel.importSuccess")), state.NodeIdList()) : -2 == responseValue.Code ? message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.FormatError")) : message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  state.messageShowLoad = false;
}
function handleSearch(selectedValue, cellValue, rowValue) {
  cellValue();
  state.searchText = selectedValue[0];
  state.searchedColumn = rowValue;
}
function handleReset(payloadValue) {
  payloadValue();
  state.searchText = "";
}
function chargeDataRecordType(fieldValue) {
  state.DataRecordType = parseInt(fieldValue);
}
function onClose() {
  state.RegisterVisible = false;
}
function edit(recordItem) {
  state.isEdit = true;
  state.RegisterVisible = true;
  state.editingKey = recordItem.uuid;
  state.alarmStatus = recordItem.alarm;
  state.recordStatus = recordItem.record;
  state.ShowRegisterLoading = true;
  state.DataRecordType = recordItem.RecordType;
  recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
  setTimeout(function () {
    state.RegisterForm.setFieldsValue({
      NodeIDName: recordItem.name,
      Identifier: recordItem.Identifier,
      NodeIDDataType: recordItem.type,
      NodeIDAccessLevel: recordItem.auth,
      dataUnit: recordItem.unit,
      NodeIDDec: recordItem.Description,
      ConversionExpression: recordItem.conversionExpression
    });
    recordItem.alarm == 1 ? state.RegisterForm.setFieldsValue({
      dataAlarm: recordItem.alarm.toString(),
      AlarmLevel: recordItem.alarmLevel.toString(),
      dataRecord: recordItem.record.toString(),
      AlarmMessage: recordItem.AlarmMessage,
      AlarmClearMessage: recordItem.AlarmClearMessage
    }) : recordItem.record == 1 ? state.RegisterForm.setFieldsValue({
      dataAlarm: recordItem.alarm.toString(),
      dataRecord: recordItem.record.toString(),
      dataRecordType: recordItem.RecordType.toString(),
      dataRecordChargeValue: recordItem.RecordDataCharge.toString(),
      dataRecordTime: recordItem.recordInterval.toString()
    }) : state.RegisterForm.setFieldsValue({
      dataRecord: recordItem.record.toString(),
      dataAlarm: recordItem.alarm.toString()
    });
    state.ShowRegisterLoading = false;
  }, 500);
  state.editVisible = true;
}
function save() {
  state.RegisterForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var uuidRecord: Record<string, DynamicValue> = {
        uuid: state.editingKey,
        muid: state.$route.params.uid,
        data: {
          name: state.RegisterForm.getFieldValue("NodeIDName"),
          Identifier: state.RegisterForm.getFieldValue("Identifier"),
          auth: state.RegisterForm.getFieldValue("NodeIDAccessLevel"),
          type: state.RegisterForm.getFieldValue("NodeIDDataType"),
          unit: state.RegisterForm.getFieldValue("dataUnit"),
          conversionExpression: state.RegisterForm.getFieldValue("ConversionExpression"),
          alarm: parseInt(state.RegisterForm.getFieldValue("dataAlarm")),
          record: parseInt(state.RegisterForm.getFieldValue("dataRecord")),
          Description: state.RegisterForm.getFieldValue("NodeIDDec")
        }
      };
      uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(state.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = state.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = state.RegisterForm.getFieldValue("AlarmClearMessage"));
      uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(state.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(state.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(state.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = state.RegisterForm.getFieldValue("dataRecordChargeValue") ? state.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
      var fieldValue2 = state;
      mqttApi.mqttModelNodeIDEdit(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(fieldValue2.registerGroupDataSource),
            memberValue = computedValue.filter(function (entryItem) {
              return fieldValue2.editingKey === entryItem.uuid;
            })[0];
          memberValue && (memberValue.name = fieldValue2.RegisterForm.getFieldValue("NodeIDName"), memberValue.Identifier = fieldValue2.RegisterForm.getFieldValue("Identifier"), memberValue.auth = fieldValue2.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValue.type = fieldValue2.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.unit = fieldValue2.RegisterForm.getFieldValue("dataUnit"), memberValue.conversionExpression = fieldValue2.RegisterForm.getFieldValue("ConversionExpression"), memberValue.alarm = parseInt(fieldValue2.RegisterForm.getFieldValue("dataAlarm")), memberValue.alarmLevel = parseInt(fieldValue2.RegisterForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = fieldValue2.RegisterForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = fieldValue2.RegisterForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(fieldValue2.RegisterForm.getFieldValue("dataRecord")), memberValue.RecordType = parseInt(fieldValue2.RegisterForm.getFieldValue("dataRecordType")), memberValue.recordInterval = parseInt(fieldValue2.RegisterForm.getFieldValue("dataRecordTime")), memberValue.RecordDataCharge = fieldValue2.RegisterForm.getFieldValue("dataRecordChargeValue") ? fieldValue2.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", fieldValue2.registerGroupDataSource = computedValue);
          message.success(fieldValue2.$t("dataModel.saveSuccess"));
          fieldValue2.RegisterVisible = false;
        } else message.error(fieldValue2.$t("dataModel.saveFailed"));
      });
    }
  });
}
function NodeIdList() {
  state.messageShowLoad = true;
  var muidRecord: Record<string, DynamicValue> = {
    muid: state.$route.params.uid
  };
  state.RegisterVisible = false;
  state.registerGroupDataSource = [];
  mqttApi.mqttModelNodeIDList(muidRecord).then(function (response) {
    state.messageShowLoad = false;
    isSuccessCode(response.data.code) && (state.registerGroupDataSource = response.data.list);
  }).catch(function () {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  state.RegisterForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      state.messageShowLoad = true;
      var muidRecord = {
        muid: state.$route.params.uid,
        modeltype: 20,
        name: state.RegisterForm.getFieldValue("NodeIDName"),
        Identifier: state.RegisterForm.getFieldValue("Identifier"),
        auth: state.RegisterForm.getFieldValue("NodeIDAccessLevel"),
        type: state.RegisterForm.getFieldValue("NodeIDDataType"),
        unit: state.RegisterForm.getFieldValue("dataUnit"),
        conversionExpression: state.RegisterForm.getFieldValue("ConversionExpression"),
        alarm: parseInt(state.RegisterForm.getFieldValue("dataAlarm")),
        alarmLevel: parseInt(state.RegisterForm.getFieldValue("AlarmLevel")),
        AlarmMessage: state.RegisterForm.getFieldValue("AlarmMessage"),
        AlarmClearMessage: state.RegisterForm.getFieldValue("AlarmClearMessage"),
        record: parseInt(state.RegisterForm.getFieldValue("dataRecord")),
        RecordType: state.RegisterForm.getFieldValue("dataRecordType") ? parseInt(state.RegisterForm.getFieldValue("dataRecordType")) : 0,
        recordInterval: state.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(state.RegisterForm.getFieldValue("dataRecordTime")) : 0,
        RecordDataCharge: state.RegisterForm.getFieldValue("dataRecordChargeValue") ? state.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
        Description: state.RegisterForm.getFieldValue("NodeIDDec")
      };
      state.RegisterVisible = false;
      var fieldValue2 = state;
      mqttApi.mqttModelNodeIDAdd(muidRecord).then(function (response) {
        fieldValue2.messageShowLoad = false;
        response.data.code == 2002 ? (fieldValue2.NodeIdList(), message.success(fieldValue2.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? message.error(fieldValue2.$t("dataModel.modbusModel.RegisterExist")) : message.error(fieldValue2.$t("dataModel.saveFailed"));
      }).catch(function () {
        fieldValue2.messageShowLoad = false;
        message.error(fieldValue2.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(fieldValue, fieldValue2) {
    var uuidRecord = {
      uuid: fieldValue,
      muid: fieldValue2
    };
  mqttApi.mqttModelNodeIDDel(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (message.success(state.$t("dataModel.deleteSuccess")), state.NodeIdList()) : message.error(state.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  state.$router.push("/DeviceModel/MqttModel");
}
function alarmCharge(fieldValue) {
  state.alarmStatus = parseInt(fieldValue);
  nextTick(function () {
    state.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function recordCharge(fieldValue) {
  state.recordStatus = parseInt(fieldValue);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get json_fields_cn() {return json_fields_cn.value;},
  set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
  get json_meta() {return json_meta.value;},
  set json_meta(v: DynamicValue) {json_meta.value = v;},
  get exportName() {return exportName.value;},
  set exportName(v: DynamicValue) {exportName.value = v;},
  get localUpgradeUrl() {return localUpgradeUrl.value;},
  set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get importUrl() {return importUrl.value;},
  set importUrl(v: DynamicValue) {importUrl.value = v;},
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
  get selectDataTableUuid() {return selectDataTableUuid.value;},
  set selectDataTableUuid(v: DynamicValue) {selectDataTableUuid.value = v;},
  get searchText() {return searchText.value;},
  set searchText(v: DynamicValue) {searchText.value = v;},
  get searchInput() {return searchInput.value;},
  set searchInput(v: DynamicValue) {searchInput.value = v;},
  get searchedColumn() {return searchedColumn.value;},
  set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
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
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  localUpgradeCharge: localUpgradeCharge,
  handleSearch: handleSearch,
  handleReset: handleReset,
  chargeDataRecordType: chargeDataRecordType,
  onClose: onClose,
  edit: edit,
  save: save,
  NodeIdList: NodeIdList,
  AddNodeId: AddNodeId,
  deleteRecord: deleteRecord,
  onBlackCLK: onBlackCLK,
  alarmCharge: alarmCharge,
  recordCharge: recordCharge
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
isEdit.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
json_fields_cn.value = {
  "数据名称": "name",
  "数据标识": "Identifier",
  "权限(ReadOnly,ReadWrite)": "auth",
  "类型": {
    field: "type",
    callback: function (fieldValue) {
      switch (fieldValue) {
        case "1":
          return "Boolean";
        case "2":
          return "Int";
        case "3":
          return "Float";
        case "4":
          return "Double";
        case "5":
          return "String";
      }
    }
  },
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
    callback: function (fieldValue) {
      switch (fieldValue) {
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
exportName.value = "Mqtt数据模板";
localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + state.$route.params.uid;
DataRecordType.value = 0;
importUrl.value = routes.ImportNodeID + "/" + state.$route.params.uid;
registerGroupListTable.value = true;
error.value = "";
NodeIDAccessLevel.value = [];
ShowRegisterLoading.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
selectDataTableUuid.value = [];
searchText.value = "";
searchInput.value = null;
searchedColumn.value = "";
rowSelection.value = {
  onSelect: state.onDataTableSelect,
  onSelectAll: state.onDataTableSelectAll
};
RegisterVisible.value = false;
editVisible.value = false;
messageShowLoad.value = false;
RegisterMessageShowLoad.value = false;
registerGroupColumns.value = [{
  slotName: state.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    filterDropdown: "filterDropdown",
    filterIcon: "filterIcon",
    customRender: "name",
    title: state.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name",
  onFilter: function (toLowerCaseValue?: DynamicValue, recordData?: DynamicValue) {
    return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
  },
  onFilterDropdownOpenChange: function (dataValue?: DynamicValue) {
    dataValue && setTimeout(function () {
      state.searchInput.focus();
    }, 0);
  }
}, {
  slotName: state.$t("dataModel.opcuaModel.Identifier"),
  scopedSlots: {
    customRender: "Identifier",
    title: state.$t("dataModel.opcuaModel.Identifier")
  },
  width: "15%",
  align: "left",
  dataIndex: "Identifier"
}, {
  slotName: state.$t("dataModel.opcuaModel.NodeIDDataType"),
  scopedSlots: {
    customRender: "NodeIDDataType",
    title: state.$t("dataModel.opcuaModel.NodeIDDataType")
  },
  width: "15%",
  align: "center",
  dataIndex: "type"
}, {
  slotName: state.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
  scopedSlots: {
    customRender: "NodeIDAccessLevel",
    title: state.$t("dataModel.opcuaModel.NodeIDAccessLevel")
  },
  width: "15%",
  align: "center",
  dataIndex: "auth"
}, {
  title: state.$t("dataModel.modelTableOpt"),
  width: "15%",
  scopedSlots: {
    customRender: "action"
  }
}];
dataSource.value = itemList;
registerGroupDataSource.value = [];
selectedRows.value = [];
(RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "dataRecordType": '0' });
onMounted(function () {

});
onActivated(function () {

});
(() => {
  state.NodeIdList();
  state.registerGroupListTable = true;
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/MqttNodeid.css"></style>
