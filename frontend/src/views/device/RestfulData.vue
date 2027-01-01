<template>

<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <AppIcon name="plus">
        </AppIcon>
        {{ $t('dataModel.RESTFulData.AddModelData') }}</a-button>
        <a-button type="default" @click="onBlackCLK()">
          <AppIcon name="backward">
          </AppIcon>
          {{ $t('dataModel.opcuaModel.Back') }}</a-button>
        </a-space>
        <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
          <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
            <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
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
import * as restfulApi from "@/api/services/RestfulApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "RESTFulDataList" });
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
const DataRecordType = __ref(undefined);
const registerGroupListTable = __ref(undefined);
const error = __ref(undefined);
const NodeIDAccessLevel = __ref(undefined);
const ShowRegisterLoading = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const selectDataTableUuid = __ref(undefined);
const rowSelection = __ref(undefined);
const RegisterVisible = __ref(undefined);
const editVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const RegisterMessageShowLoad = __ref(undefined);
const registerGroupColumns = __ref(undefined);
const dataSource = __ref(undefined);
const registerGroupDataSource = __ref(undefined);
const selectedRows = __ref(undefined);
function isSpec(fieldValueSecondary) {
  return /[~!@#$%^&*<>|'-]/gi.test(fieldValueSecondary);
}
function isValidateTxtNonSpec(itemValue, charAtValue, currentValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    sfcVm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? currentValue(new Error(sfcVm.$t("status.noSpecialCharOrSpace"))) : currentValue();
  } else currentValue();
}
function chargeDataRecordType(fieldValue) {
  sfcVm.DataRecordType = parseInt(fieldValue);
}
function onClose() {
  sfcVm.RegisterVisible = false;
}
function edit(recordData) {
  var componentInstance = sfcVm;
  sfcVm.isEdit = true;
  sfcVm.RegisterVisible = true;
  sfcVm.editingKey = recordData.uuid;
  sfcVm.alarmStatus = recordData.alarm;
  sfcVm.recordStatus = recordData.record;
  sfcVm.ShowRegisterLoading = true;
  sfcVm.DataRecordType = recordData.RecordType;
  recordData.recordInterval == 0 && (recordData.recordInterval = 1);
  setTimeout(function () {
    componentInstance.RegisterForm.setFieldsValue({
      NodeIDName: recordData.name,
      NodeIDPath: recordData.NodeIDPath,
      NodeIDDataType: recordData.type,
      NodeIDAccessLevel: recordData.auth,
      dataUnit: recordData.unit,
      ConversionExpression: recordData.conversionExpression
    });
    recordData.alarm == 1 ? componentInstance.RegisterForm.setFieldsValue({
      dataAlarm: recordData.alarm.toString(),
      AlarmLevel: recordData.alarmLevel.toString(),
      dataRecord: recordData.record.toString(),
      AlarmMessage: recordData.AlarmMessage,
      AlarmClearMessage: recordData.AlarmClearMessage
    }) : recordData.record == 1 ? componentInstance.RegisterForm.setFieldsValue({
      dataAlarm: recordData.alarm.toString(),
      dataRecord: recordData.record.toString(),
      dataRecordType: recordData.RecordType.toString(),
      dataRecordChargeValue: recordData.RecordDataCharge.toString(),
      dataRecordTime: recordData.recordInterval.toString()
    }) : componentInstance.RegisterForm.setFieldsValue({
      dataRecord: recordData.record.toString(),
      dataAlarm: recordData.alarm.toString()
    });
    componentInstance.ShowRegisterLoading = false;
  }, 500);
  sfcVm.editVisible = true;
}
function save() {
  var componentInstanceSecondary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (entryValue?: DynamicValue) {
    if (!entryValue) {
      var uuidRecord: Record<string, DynamicValue> = {
        uuid: componentInstanceSecondary.editingKey,
        muid: componentInstanceSecondary.$route.params.uid,
        data: {
          name: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDName"),
          NodeIDPath: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDPath"),
          auth: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
          type: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDDataType"),
          unit: componentInstanceSecondary.RegisterForm.getFieldValue("dataUnit"),
          conversionExpression: componentInstanceSecondary.RegisterForm.getFieldValue("ConversionExpression"),
          alarm: parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataAlarm")),
          record: parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataRecord")),
          Description: componentInstanceSecondary.RegisterForm.getFieldValue("NodeIDDec")
        }
      };
      uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = componentInstanceSecondary.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = componentInstanceSecondary.RegisterForm.getFieldValue("AlarmClearMessage"));
      uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSecondary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
      var localValue = componentInstanceSecondary;
      restfulApi.editrestfulData(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(localValue.registerGroupDataSource),
            memberValue = computedValue.filter(function (entryItem?: DynamicValue) {
              return localValue.editingKey === entryItem.uuid;
            })[0];
          memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.NodeIDPath = localValue.RegisterForm.getFieldValue("NodeIDPath"), memberValue.auth = localValue.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValue.type = localValue.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.unit = localValue.RegisterForm.getFieldValue("dataUnit"), memberValue.conversionExpression = localValue.RegisterForm.getFieldValue("ConversionExpression"), memberValue.alarm = parseInt(localValue.RegisterForm.getFieldValue("dataAlarm")), memberValue.alarmLevel = parseInt(localValue.RegisterForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = localValue.RegisterForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = localValue.RegisterForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(localValue.RegisterForm.getFieldValue("dataRecord")), memberValue.RecordType = parseInt(localValue.RegisterForm.getFieldValue("dataRecordType")), memberValue.recordInterval = parseInt(localValue.RegisterForm.getFieldValue("dataRecordTime")), memberValue.RecordDataCharge = localValue.RegisterForm.getFieldValue("dataRecordChargeValue") ? localValue.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.registerGroupDataSource = computedValue);
          __message.success(localValue.$t("dataModel.saveSuccess"));
          localValue.RegisterVisible = false;
        } else response.data.code == 2001 ? __message.error(localValue.$t("dataModel.RESTFulData.RegisterExist")) : __message.error(localValue.$t("dataModel.saveFailed"));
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
  var componentInstanceTertiary = sfcVm;
  componentInstanceTertiary.registerGroupDataSource = [];
  restfulApi.getrestfulDataList(muidRecord).then(function (responseSecondary?: DynamicValue) {
    componentInstanceTertiary.messageShowLoad = false;
    responseSecondary.data.code == 0 && (componentInstanceTertiary.registerGroupDataSource = responseSecondary.data.list);
  }).catch(function () {
    componentInstanceTertiary.messageShowLoad = false;
    __message.error(componentInstanceTertiary.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  var componentInstanceQuaternary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (dataValue?: DynamicValue) {
    if (!dataValue) {
      componentInstanceQuaternary.messageShowLoad = true;
      var muidRecordSecondary: Record<string, DynamicValue> = {
        muid: componentInstanceQuaternary.$route.params.uid,
        modeltype: 3,
        name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
        NodeIDPath: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDPath"),
        auth: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
        type: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDataType"),
        unit: componentInstanceQuaternary.RegisterForm.getFieldValue("dataUnit"),
        conversionExpression: componentInstanceQuaternary.RegisterForm.getFieldValue("ConversionExpression"),
        alarm: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataAlarm")),
        alarmLevel: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmLevel")),
        AlarmMessage: componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmMessage"),
        AlarmClearMessage: componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmClearMessage"),
        record: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecord")),
        RecordType: componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType")) : 0,
        recordInterval: componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")) : 0,
        RecordDataCharge: componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
        Description: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDec")
      };
      componentInstanceQuaternary.RegisterVisible = false;
      var currentValueSecondary = componentInstanceQuaternary;
      restfulApi.addrestfulData(muidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
        currentValueSecondary.messageShowLoad = false;
        responseTertiary.data.code == 2002 ? (currentValueSecondary.RESTFulDataList(), __message.success(currentValueSecondary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? __message.error(currentValueSecondary.$t("dataModel.RESTFulData.RegisterExist")) : __message.error(currentValueSecondary.$t("dataModel.saveFailed"));
      }).catch(function () {
        currentValueSecondary.messageShowLoad = false;
        __message.error(currentValueSecondary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(optionValue, inputValue) {
  var componentInstanceQuinary = sfcVm,
    uuidRecordSecondary: Record<string, DynamicValue> = {
      uuid: optionValue,
      muid: inputValue
    };
  restfulApi.delrestfulData(uuidRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 200 ? (__message.success(componentInstanceQuinary.$t("dataModel.deleteSuccess")), componentInstanceQuinary.RESTFulDataList()) : __message.error(componentInstanceQuinary.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  sfcVm.$router.push("/DeviceModel/RestFulModel");
}
function alarmCharge(resultValue) {
  sfcVm.alarmStatus = parseInt(resultValue);
  var componentInstanceSenary = sfcVm;
  __nextTick(function () {
    componentInstanceSenary.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function recordCharge(selectedValue) {
  sfcVm.recordStatus = parseInt(selectedValue);
}
const __state: Record<string, DynamicValue> = {
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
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
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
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
DataRecordType.value = 0;
registerGroupListTable.value = true;
error.value = "";
NodeIDAccessLevel.value = [];
ShowRegisterLoading.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
selectDataTableUuid.value = [];
rowSelection.value = {
  onSelect: sfcVm.onDataTableSelect,
  onSelectAll: sfcVm.onDataTableSelectAll
};
RegisterVisible.value = false;
editVisible.value = false;
messageShowLoad.value = false;
RegisterMessageShowLoad.value = false;
registerGroupColumns.value = [{
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    customRender: "name",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name"
}, {
  slotName: sfcVm.$t("dataModel.RESTFulData.NodeIDPath"),
  scopedSlots: {
    customRender: "uuid",
    title: sfcVm.$t("dataModel.RESTFulData.NodeIDPath")
  },
  width: "20%",
  align: "left",
  dataIndex: "uuid"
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
<style src="@/styles/views/device/RestfulData.css"></style>
