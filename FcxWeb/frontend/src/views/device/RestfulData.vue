<template>

<div class="view-restful-data">
  <a-card class="u-min-height-400px">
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
        <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
          <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
            <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
              <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;NodeIDDataType&quot;) || column.key === &quot;NodeIDDataType&quot; || column.dataIndex === &quot;NodeIDDataType&quot; || column.slotName === &quot;NodeIDDataType&quot;">
                <template v-if="1==text">
                  <span>
                    Boolean</span>
                  </template>
                  <template v-else>
                    <template v-if="2==text">
                      <span>
                        SByte</span>
                      </template>
                      <template v-else>
                        <template v-if="3==text">
                          <span>
                            Byte</span>
                          </template>
                          <template v-else>
                            <template v-if="4==text">
                              <span>
                                Int16</span>
                              </template>
                              <template v-else>
                                <template v-if="5==text">
                                  <span>
                                    UInt16</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="6==text">
                                      <span>
                                        Int32</span>
                                      </template>
                                      <template v-else>
                                        <template v-if="7==text">
                                          <span>
                                            UInt32</span>
                                          </template>
                                          <template v-else>
                                            <template v-if="8==text">
                                              <span>
                                                Int64</span>
                                              </template>
                                              <template v-else>
                                                <template v-if="9==text">
                                                  <span>
                                                    UInt64</span>
                                                  </template>
                                                  <template v-else>
                                                    <template v-if="10==text">
                                                      <span>
                                                        Float</span>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="11==text">
                                                          <span>
                                                            Double</span>
                                                          </template>
                                                          <template v-else>
                                                            <template v-if="12==text">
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
                                                  <a-col class="u-display-none" :span="12">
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import * as restfulApi from "@/api/services/RestfulApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "RESTFulDataList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var itemList: DynamicValue[] = [];
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_RegisterForm = ref(null);
const __form_ref_EditForm = ref(null);
const RegisterForm = createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
const EditForm = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const isEdit = ref(undefined);
const pagination = ref(undefined);
const DataRecordType = ref(undefined);
const registerGroupListTable = ref(undefined);
const error = ref(undefined);
const NodeIDAccessLevel = ref(undefined);
const ShowRegisterLoading = ref(undefined);
const alarmStatus = ref(undefined);
const recordStatus = ref(undefined);
const selectDataTableUuid = ref(undefined);
const rowSelection = ref(undefined);
const RegisterVisible = ref(undefined);
const editVisible = ref(undefined);
const messageShowLoad = ref(undefined);
const RegisterMessageShowLoad = ref(undefined);
const registerGroupColumns = ref(undefined);
const dataSource = ref(undefined);
const registerGroupDataSource = ref(undefined);
const selectedRows = ref(undefined);
function isSpec(fieldValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(fieldValue);
}
function isValidateTxtNonSpec(itemValue, charAtValue, fieldValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValue2 = charAtValue.charAt(0);
    state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? fieldValue(new Error(state.$t("status.noSpecialCharOrSpace"))) : fieldValue();
  } else fieldValue();
}
function chargeDataRecordType(fieldValue) {
  state.DataRecordType = parseInt(fieldValue);
}
function onClose() {
  state.RegisterVisible = false;
}
function edit(recordData) {
  state.isEdit = true;
  state.RegisterVisible = true;
  state.editingKey = recordData.uuid;
  state.alarmStatus = recordData.alarm;
  state.recordStatus = recordData.record;
  state.ShowRegisterLoading = true;
  state.DataRecordType = recordData.RecordType;
  recordData.recordInterval == 0 && (recordData.recordInterval = 1);
  setTimeout(function () {
    state.RegisterForm.setFieldsValue({
      NodeIDName: recordData.name,
      NodeIDPath: recordData.NodeIDPath,
      NodeIDDataType: recordData.type,
      NodeIDAccessLevel: recordData.auth,
      dataUnit: recordData.unit,
      ConversionExpression: recordData.conversionExpression
    });
    recordData.alarm == 1 ? state.RegisterForm.setFieldsValue({
      dataAlarm: recordData.alarm.toString(),
      AlarmLevel: recordData.alarmLevel.toString(),
      dataRecord: recordData.record.toString(),
      AlarmMessage: recordData.AlarmMessage,
      AlarmClearMessage: recordData.AlarmClearMessage
    }) : recordData.record == 1 ? state.RegisterForm.setFieldsValue({
      dataAlarm: recordData.alarm.toString(),
      dataRecord: recordData.record.toString(),
      dataRecordType: recordData.RecordType.toString(),
      dataRecordChargeValue: recordData.RecordDataCharge.toString(),
      dataRecordTime: recordData.recordInterval.toString()
    }) : state.RegisterForm.setFieldsValue({
      dataRecord: recordData.record.toString(),
      dataAlarm: recordData.alarm.toString()
    });
    state.ShowRegisterLoading = false;
  }, 500);
  state.editVisible = true;
}
function save() {
  state.RegisterForm.validateFields(function (entryValue?: DynamicValue) {
    if (!entryValue) {
      var uuidRecord: Record<string, DynamicValue> = {
        uuid: state.editingKey,
        muid: state.$route.params.uid,
        data: {
          name: state.RegisterForm.getFieldValue("NodeIDName"),
          NodeIDPath: state.RegisterForm.getFieldValue("NodeIDPath"),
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
      var localValue = state;
      restfulApi.editrestfulData(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(localValue.registerGroupDataSource),
            memberValue = computedValue.filter(function (entryItem?: DynamicValue) {
              return localValue.editingKey === entryItem.uuid;
            })[0];
          memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.NodeIDPath = localValue.RegisterForm.getFieldValue("NodeIDPath"), memberValue.auth = localValue.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValue.type = localValue.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.unit = localValue.RegisterForm.getFieldValue("dataUnit"), memberValue.conversionExpression = localValue.RegisterForm.getFieldValue("ConversionExpression"), memberValue.alarm = parseInt(localValue.RegisterForm.getFieldValue("dataAlarm")), memberValue.alarmLevel = parseInt(localValue.RegisterForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = localValue.RegisterForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = localValue.RegisterForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(localValue.RegisterForm.getFieldValue("dataRecord")), memberValue.RecordType = parseInt(localValue.RegisterForm.getFieldValue("dataRecordType")), memberValue.recordInterval = parseInt(localValue.RegisterForm.getFieldValue("dataRecordTime")), memberValue.RecordDataCharge = localValue.RegisterForm.getFieldValue("dataRecordChargeValue") ? localValue.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.registerGroupDataSource = computedValue);
          message.success(localValue.$t("dataModel.saveSuccess"));
          localValue.RegisterVisible = false;
        } else response.data.code == 2001 ? message.error(localValue.$t("dataModel.RESTFulData.RegisterExist")) : message.error(localValue.$t("dataModel.saveFailed"));
      });
    }
  });
}
function RESTFulDataList() {
  state.messageShowLoad = true;
  var muidRecord: Record<string, DynamicValue> = {
    muid: state.$route.params.uid
  };
  state.RegisterVisible = false;
  state.registerGroupDataSource = [];
  restfulApi.getrestfulDataList(muidRecord).then(function (response) {
    state.messageShowLoad = false;
    isSuccessCode(response.data.code) && (state.registerGroupDataSource = response.data.list);
  }).catch(function () {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  state.RegisterForm.validateFields(function (dataValue?: DynamicValue) {
    if (!dataValue) {
      state.messageShowLoad = true;
      var muidRecord = {
        muid: state.$route.params.uid,
        modeltype: 3,
        name: state.RegisterForm.getFieldValue("NodeIDName"),
        NodeIDPath: state.RegisterForm.getFieldValue("NodeIDPath"),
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
      var fieldValue = state;
      restfulApi.addrestfulData(muidRecord).then(function (response) {
        fieldValue.messageShowLoad = false;
        response.data.code == 2002 ? (fieldValue.RESTFulDataList(), message.success(fieldValue.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? message.error(fieldValue.$t("dataModel.RESTFulData.RegisterExist")) : message.error(fieldValue.$t("dataModel.saveFailed"));
      }).catch(function () {
        fieldValue.messageShowLoad = false;
        message.error(fieldValue.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(optionValue, inputValue) {
    var uuidRecord = {
      uuid: optionValue,
      muid: inputValue
    };
  restfulApi.delrestfulData(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (message.success(state.$t("dataModel.deleteSuccess")), state.RESTFulDataList()) : message.error(state.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  state.$router.push("/DeviceModel/RestFulModel");
}
function alarmCharge(resultValue) {
  state.alarmStatus = parseInt(resultValue);
  nextTick(function () {
    state.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function recordCharge(selectedValue) {
  state.recordStatus = parseInt(selectedValue);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
    customRender: "name",
    title: state.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name"
}, {
  slotName: state.$t("dataModel.RESTFulData.NodeIDPath"),
  scopedSlots: {
    customRender: "uuid",
    title: state.$t("dataModel.RESTFulData.NodeIDPath")
  },
  width: "20%",
  align: "left",
  dataIndex: "uuid"
}, {
  slotName: state.$t("dataModel.opcuaModel.NodeIDDataType"),
  scopedSlots: {
    customRender: "NodeIDDataType",
    title: state.$t("dataModel.opcuaModel.NodeIDDataType")
  },
  width: "10%",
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
  state.RESTFulDataList();
  state.registerGroupListTable = true;
})();
defineExpose(state);</script>
<style src="@/styles/views/device/RestfulData.css"></style>
