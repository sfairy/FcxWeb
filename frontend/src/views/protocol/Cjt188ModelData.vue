<template>

<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <AppIcon name="plus">
        </AppIcon>
        {{ $t('dataModel.DLT645Model.AddData') }}</a-button>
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
            <a-button type="link" @click="onBlackCLK()">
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
                                                      <a-col :span="12">
                                                        <a-form-item :name="'DataFlag'" :rules="[{required:true,message:$t('dataModel.DLT645Model.DataFlag'),whitespace:true}]" :label="$t('dataModel.DLT645Model.DataFlag')">
                                                          <a-input v-model:value="RegisterForm.model['DataFlag']" autocomplete="autocomplete" >
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                    </a-row>
                                                    <a-row :gutter="16">
                                                      <a-col :span="12">
                                                        <a-form-item :name="'NodeIDDataType'" :rules="[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                          <a-select v-model:value="RegisterForm.model['NodeIDDataType']" class="DataType" autocomplete="autocomplete" >
                                                            <a-select-option value="8">
                                                              Int64</a-select-option>
                                                              <a-select-option value="9">
                                                                UInt64</a-select-option>
                                                                <a-select-option value="10">
                                                                  Float</a-select-option>
                                                                  <a-select-option value="11">
                                                                    Double</a-select-option>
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
                                                                  </a-row>
                                                                  <a-row :gutter="16">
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
                                                                    </a-row>
                                                                    <a-row :gutter="16">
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
                                                                              </a-row>
                                                                              <template v-if="alarmStatus">
                                                                                <div>
                                                                                  <a-row :gutter="16">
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
                                                                                            </a-row>
                                                                                          </div>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <div>
                                                                                            <a-row :gutter="16">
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
                                                                                                              <a-select-option value="4">
                                                                                                                {{ $t('dataModel.dataRecordExactly') }}</a-select-option>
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
                                                                                                        <template v-if="recordStatus&amp;&amp;4==DataRecordType">
                                                                                                          <a-col :span="12">
                                                                                                            <a-form-item :name="'dataRecordExactlyInterval'" :rules="[{required:true,message:$t('dataModel.dataRecordExactlyInterval')}]" :label="$t('dataModel.dataRecordExactlyInterval')">
                                                                                                              <a-select v-model:value="RegisterForm.model['dataRecordExactlyInterval']" autocomplete="autocomplete" >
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
                                                                                                                </a-row>
                                                                                                              </div>
                                                                                                            </template>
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
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "DLT645ModelNodeID" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(sfcVm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueQuinary(itemValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.DLT645MODELNODEIDADD, request.httpMethods.POST, itemValue));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueQuinary);
}));
function resolveValueSecondary(currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSenary(fieldValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        return iteratorState.abrupt("return", request.request(routes.DLT645MODELNODEIDDEL, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueSenary);
}));
function resolveValueTertiary(entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(sfcVm, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSeptenary(dataValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        return iteratorStateSecondary.abrupt("return", request.request(routes.DLT645MODELNODEIDEDIT, request.httpMethods.POST, dataValue));
      case 1:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueSeptenary);
}));
function resolveValueQuaternary(optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuaternary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueOctonary(inputValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
    for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
      case 0:
        return iteratorStateTertiary.abrupt("return", request.request(routes.DLT645MODELNODEIDLIST, request.httpMethods.POST, inputValue));
      case 1:
      case "end":
        return iteratorStateTertiary.stop();
    }
  }, resolveValueOctonary);
}));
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
const importUrl = __ref(undefined);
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
const json_fields_cn = __ref(undefined);
const json_meta = __ref(undefined);
const exportName = __ref(undefined);
const localUpgradeUrl = __ref(undefined);
const registerGroupColumns = __ref(undefined);
const dataSource = __ref(undefined);
const registerGroupDataSource = __ref(undefined);
const selectedRows = __ref(undefined);
function handleExport() {
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueNonary() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return localValue = componentInstance.registerGroupDataSource.map(function (entryItem?: DynamicValue) {
            var resultRecord: DynamicValue = {};
            for (var currentValueSecondary in componentInstance.json_fields_cn) {
              var localValue2Value = componentInstance.json_fields_cn[currentValueSecondary];
              if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
                  var memberValue = entryItem[localValue2Value.field];
                  localValue2Value.callback ? resultRecord[currentValueSecondary] = localValue2Value.callback(memberValue) : resultRecord[currentValueSecondary] = memberValue;
                }
              }
            }
            return resultRecord;
          }), iteratorStateQuaternary.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstance.json_fields_cn, componentInstance.exportName, "", false);
        case 3:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueNonary);
  }))();
}
function isSpec(fieldValueTertiary) {
  return /[~!@#$%^&*<>|'-]/gi.test(fieldValueTertiary);
}
function isValidateTxtNonSpec(fieldValueQuaternary, charAtValue, fieldValueQuinary) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    sfcVm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? fieldValueQuinary(new Error(sfcVm.$t("status.noSpecialCharOrSpace"))) : fieldValueQuinary();
  } else fieldValueQuinary();
}
function localUpgradeCharge(fileValue) {
  if (sfcVm.dataSource = [], sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.importSuccess")), sfcVm.NodeIdList()) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  sfcVm.messageShowLoad = false;
}
function chargeDataRecordType(fieldValueSenary) {
  sfcVm.DataRecordType = parseInt(fieldValueSenary);
}
function beforeUpload() {
  __message.loading({
    content: sfcVm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    loadingKey: "updatable",
    duration: 0
  });
}
function nodeidImport(fileValueSecondary) {
  sfcVm.dataSource = [];
  var componentInstanceSecondary = sfcVm;
  (sfcVm.messageShowLoad = true, "done" === fileValueSecondary.file.status) && (fileValueSecondary.file.response.Code == 0 ? (sfcVm.NodeIdList(), __message.success(sfcVm.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
    __message.destroy();
  }, 1000)) : (__message.error(sfcVm.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
    __message.destroy();
  }, 1000)));
  sfcVm.messageShowLoad = false;
}
function onClose() {
  sfcVm.RegisterVisible = false;
}
function edit(recordData) {
  var componentInstanceTertiary = sfcVm;
  sfcVm.isEdit = true;
  sfcVm.RegisterVisible = true;
  sfcVm.editingKey = recordData.uuid;
  sfcVm.alarmStatus = recordData.alarm;
  sfcVm.recordStatus = recordData.record;
  sfcVm.ShowRegisterLoading = true;
  sfcVm.DataRecordType = recordData.RecordType;
  recordData.recordInterval == 0 && (recordData.recordInterval = 1);
  setTimeout(function () {
    componentInstanceTertiary.RegisterForm.setFieldsValue({
      NodeIDName: recordData.name,
      DataFlag: recordData.DataIdentification,
      NodeIDDataType: recordData.type,
      NodeIDAccessLevel: recordData.auth,
      dataUnit: recordData.unit,
      NodeIDDec: recordData.Description,
      ConversionExpression: recordData.conversionExpression
    });
    recordData.alarm == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
      dataAlarm: recordData.alarm.toString(),
      AlarmLevel: recordData.alarmLevel.toString(),
      dataRecord: recordData.record.toString(),
      AlarmMessage: recordData.AlarmMessage,
      AlarmClearMessage: recordData.AlarmClearMessage
    }) : recordData.record == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
      dataAlarm: recordData.alarm.toString(),
      dataRecord: recordData.record.toString(),
      dataRecordType: recordData.RecordType.toString(),
      dataRecordChargeValue: recordData.RecordDataCharge.toString(),
      dataRecordExactlyInterval: recordData.RecordDataTimely.toString(),
      dataRecordTime: recordData.recordInterval.toString()
    }) : componentInstanceTertiary.RegisterForm.setFieldsValue({
      dataRecord: recordData.record.toString(),
      dataAlarm: recordData.alarm.toString()
    });
    componentInstanceTertiary.ShowRegisterLoading = false;
  }, 500);
  sfcVm.editVisible = true;
}
function save() {
  var componentInstanceQuaternary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (fieldValueSeptenary?: DynamicValue) {
    if (!fieldValueSeptenary) {
      var uuidRecord: Record<string, DynamicValue> = {
        uuid: componentInstanceQuaternary.editingKey,
        muid: componentInstanceQuaternary.$route.params.uid,
        data: {
          name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
          DataIdentification: componentInstanceQuaternary.RegisterForm.getFieldValue("DataFlag"),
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
      uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", uuidRecord.data.RecordDataTimely = componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "");
      var currentValueTertiary = componentInstanceQuaternary;
      resolveValueTertiary(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(currentValueTertiary.registerGroupDataSource),
            memberValueSecondary = computedValue.filter(function (entryItemSecondary?: DynamicValue) {
              return currentValueTertiary.editingKey === entryItemSecondary.uuid;
            })[0];
          memberValueSecondary && (memberValueSecondary.name = currentValueTertiary.RegisterForm.getFieldValue("NodeIDName"), memberValueSecondary.DataIdentification = currentValueTertiary.RegisterForm.getFieldValue("DataFlag"), memberValueSecondary.auth = currentValueTertiary.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValueSecondary.type = currentValueTertiary.RegisterForm.getFieldValue("NodeIDDataType"), memberValueSecondary.unit = currentValueTertiary.RegisterForm.getFieldValue("dataUnit"), memberValueSecondary.conversionExpression = currentValueTertiary.RegisterForm.getFieldValue("ConversionExpression"), memberValueSecondary.alarm = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataAlarm")), memberValueSecondary.alarmLevel = parseInt(currentValueTertiary.RegisterForm.getFieldValue("AlarmLevel")), memberValueSecondary.AlarmMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmMessage"), memberValueSecondary.AlarmClearMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmClearMessage"), memberValueSecondary.record = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecord")), memberValueSecondary.RecordType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordType")), memberValueSecondary.recordInterval = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordTime")), memberValueSecondary.RecordDataCharge = currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", memberValueSecondary.RecordDataTimely = currentValueTertiary.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "", currentValueTertiary.registerGroupDataSource = computedValue);
          __message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
          currentValueTertiary.RegisterVisible = false;
        } else __message.error(currentValueTertiary.$t("dataModel.saveFailed"));
      });
    }
  });
}
function NodeIdList() {
  sfcVm.messageShowLoad = true;
  var muidRecord: Record<string, DynamicValue> = {
    muid: sfcVm.$route.params.uid
  };
  sfcVm.RegisterVisible = false;
  var componentInstanceQuinary = sfcVm;
  componentInstanceQuinary.registerGroupDataSource = [];
  resolveValueQuaternary(muidRecord).then(function (responseSecondary?: DynamicValue) {
    componentInstanceQuinary.messageShowLoad = false;
    responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
  }).catch(function () {
    componentInstanceQuinary.messageShowLoad = false;
    __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  var componentInstanceSenary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (fieldValueOctonary?: DynamicValue) {
    if (!fieldValueOctonary) {
      componentInstanceSenary.messageShowLoad = true;
      var muidRecordSecondary: Record<string, DynamicValue> = {
        muid: componentInstanceSenary.$route.params.uid,
        modeltype: 30,
        name: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDName"),
        DataIdentification: componentInstanceSenary.RegisterForm.getFieldValue("DataFlag"),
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
        RecordDataTimely: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordExactlyInterval") ? componentInstanceSenary.RegisterForm.getFieldValue("dataRecordExactlyInterval").toString() : "",
        Description: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDec")
      };
      componentInstanceSenary.RegisterVisible = false;
      var currentValueQuaternary = componentInstanceSenary;
      resolveValue(muidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
        currentValueQuaternary.messageShowLoad = false;
        responseTertiary.data.code == 2002 ? (currentValueQuaternary.NodeIdList(), __message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? __message.error(currentValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
      }).catch(function () {
        currentValueQuaternary.messageShowLoad = false;
        __message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(fieldValueNonary, fieldValueDenary) {
  var componentInstanceSeptenary = sfcVm;
  resolveValueSecondary({
    uuid: fieldValueNonary,
    muid: fieldValueDenary
  }).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 200 ? (__message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.NodeIdList()) : __message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  sfcVm.$router.push("/DeviceModel/DLT645Model");
}
function alarmCharge(fieldValueAuxiliary) {
  sfcVm.alarmStatus = parseInt(fieldValueAuxiliary);
  var componentInstanceOctonary = sfcVm;
  __nextTick(function () {
    componentInstanceOctonary.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function recordCharge(fieldValueAlternate) {
  sfcVm.recordStatus = parseInt(fieldValueAlternate);
}
const __state: Record<string, DynamicValue> = {
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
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
  get json_fields_cn() {return json_fields_cn.value;},
  set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
  get json_meta() {return json_meta.value;},
  set json_meta(v: DynamicValue) {json_meta.value = v;},
  get exportName() {return exportName.value;},
  set exportName(v: DynamicValue) {exportName.value = v;},
  get localUpgradeUrl() {return localUpgradeUrl.value;},
  set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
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
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  localUpgradeCharge: localUpgradeCharge,
  chargeDataRecordType: chargeDataRecordType,
  beforeUpload: beforeUpload,
  nodeidImport: nodeidImport,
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
importUrl.value = routes.ImportNodeID + "/" + sfcVm.$route.params.uid;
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
json_fields_cn.value = {
  "数据名称": "name",
  "信息点地址": "DataIdentification",
  "权限(ReadOnly,ReadWrite)": "auth",
  "类型": {
    field: "type",
    callback: function (resultValue?: DynamicValue) {
      switch (resultValue) {
        case "1":
          return "Boolean";
        case "2":
          return "SByte";
        case "3":
          return "Byte";
        case "4":
          return "Int16";
        case "5":
          return "UInt16";
        case "6":
          return "Int32";
        case "7":
          return "UInt32";
        case "8":
          return "Int64";
        case "9":
          return "UInt64";
        case "10":
          return "Float";
        case "11":
          return "Double";
        case "12":
          return "String";
      }
    }
  },
  "单位": "unit",
  "转换关系": "conversionExpression",
  "是否告警(是,否)": {
    field: "alarm",
    callback: function (selectedValue?: DynamicValue) {
      switch (selectedValue) {
        case 0:
          return "否";
        case 1:
          return "是";
      }
    }
  },
  "告警等级(提示、次要、重要、紧急、致命)": {
    field: "alarmLevel",
    callback: function (cellValue?: DynamicValue) {
      switch (cellValue) {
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
    callback: function (rowValue?: DynamicValue) {
      switch (rowValue) {
        case 0:
          return "否";
        case 1:
          return "是";
      }
    }
  },
  "存储类型(变化存储、定时存储、即时存储)": {
    field: "RecordType",
    callback: function (payloadValue?: DynamicValue) {
      switch (payloadValue) {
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
exportName.value = "CJT188数据模板";
localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + sfcVm.$route.params.uid;
registerGroupColumns.value = [{
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    customRender: "name",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name"
}, {
  slotName: sfcVm.$t("dataModel.DLT645Model.DataFlag"),
  scopedSlots: {
    customRender: "DataIdentification",
    title: sfcVm.$t("dataModel.DLT645Model.DataFlag")
  },
  width: "15%",
  align: "left",
  dataIndex: "DataIdentification"
}, {
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDDataType"),
  scopedSlots: {
    customRender: "NodeIDDataType",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDDataType")
  },
  width: "15%",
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
(RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "NodeIDDataType": '10', "NodeIDAccessLevel": 'ReadWrite', "dataAlarm": '0', "dataRecord": '0', "dataRecordType": '0', "dataRecordExactlyInterval": '5' });
__onMounted(function () {

});
__onActivated(function () {

});
(() => {
  sfcVm.NodeIdList();
  sfcVm.registerGroupListTable = true;
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/Cjt188ModelData.css"></style>
