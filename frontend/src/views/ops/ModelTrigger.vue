<template>

<a-card>
  <a-spin style="z-index: 9999; margin-right: -300px" size="large" :spinning="ShowRegisterLoading" tip="Loading...">
    <a-drawer :title="$t('alarm.trigger.addTriggerTitle')" :width="720" :open="visible" :body-style="{paddingBottom:'80px'}" :after-visible-change="afterVisibleChange" @close="onClose">
      <a-form ref="__form_ref_form" :model="form.model"  layout="vertical">
        <a-row :gutter="16">
          <a-col :span="24">
            <a-form-item :name="'TriggerAddName'" :rules="[{required:true,message:$t('alarm.trigger.TriggerAddName'),whitespace:true}]" style="margin-bottom: 5px" :label="$t('alarm.trigger.TriggerAddName')">
              <a-input v-model:value="form.model['TriggerAddName']" autocomplete="autocomplete" >
              </a-input>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="8">
            <a-form-item :name="'DeviceType'" :rules="[{required:true,message:$t('alarm.trigger.DeviceType')}]" style="margin-bottom: 5px" :label="$t('alarm.trigger.DeviceType')">
              <a-select v-model:value="form.model['DeviceType']" :disabled="isEdit"  @change="changeDeviceType">
                <template :key="index" v-for="(item, index) in supportDeviceList">
                  <a-select-option :value="item.type" >
                    {{ $t(item.name) }}</a-select-option>
                  </template>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item :name="'DeviceModel'" :rules="[{required:true,message:$t('alarm.trigger.DeviceModel')}]" style="margin-bottom: 5px" :label="$t('alarm.trigger.DeviceModel')">
                <a-select v-model:value="form.model['DeviceModel']" allowClear="" :disabled="isEdit"  @change="changeDeviceModel">
                  <template :key="index" v-for="(item, index) in supportDeviceModelList">
                    <a-select-option :value="item.uuid" >
                      {{ item.modelName }}</a-select-option>
                    </template>
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col :span="8">
                <a-form-item :name="'DeviceModelData'" :rules="[{required:true,message:$t('alarm.trigger.DeviceModel')}]" style="margin-bottom: 5px" :label="$t('alarm.trigger.DeviceModelData')">
                  <a-select v-model:value="form.model['DeviceModelData']" show-search="" option-filter-prop="children" :filter-option="filterOption" >
                    <template :key="index" v-for="(item, index) in dataModelList">
                      <a-select-option :value="item.uuid" >
                        {{ item.name }}</a-select-option>
                      </template>
                    </a-select>
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row :gutter="16">
                <a-col :span="8">
                  <a-form-item :name="'TriggerCondition'" :rules="[{required:true,message:$t('alarm.trigger.TriggerCondition')}]" style="margin-bottom: 5px" :label="$t('alarm.trigger.TriggerCondition')">
                    <a-select v-model:value="form.model['TriggerCondition']" show-search="" option-filter-prop="children"  @change="changeCondition">
                      <a-select-option value=">">
                        {{ $t('alarm.trigger.TriggerConditionGreater') }}</a-select-option>
                        <a-select-option value=">=">
                          {{ $t('alarm.trigger.TriggerConditionGreaterEq') }}</a-select-option>
                          <a-select-option value="<">
                            {{ $t('alarm.trigger.TriggerConditionLess') }}</a-select-option>
                            <a-select-option value="<=">
                              {{ $t('alarm.trigger.TriggerConditionLessEq') }}</a-select-option>
                              <a-select-option value="=">
                                {{ $t('alarm.trigger.TriggerConditionEqual') }}</a-select-option>
                                <a-select-option value="!=">
                                  {{ $t('alarm.trigger.TriggerConditionNot') }}</a-select-option>
                                  <a-select-option value="&amp;&amp;">
                                    {{ $t('alarm.trigger.TriggerConditionRange') }}</a-select-option>
                                    <a-select-option value="||">
                                      {{ $t('alarm.trigger.TriggerConditionOutRange') }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="8">
                                  <a-form-item :name="'XValue'" :rules="[{required:true,message:$t('alarm.trigger.TriggerConditionXValue'),whitespace:true}]" style="margin-bottom: 5px" :label="$t('alarm.trigger.TriggerConditionXValue')">
                                    <a-input v-model:value="form.model['XValue']" autocomplete="autocomplete" >
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                                <template v-if="'&amp;&amp;'==conditionExpress||'||'==conditionExpress">
                                  <a-col :span="8">
                                    <a-form-item :name="'YValue'" :rules="[{required:true,message:$t('alarm.trigger.TriggerConditionYValue'),whitespace:true}]" style="margin-bottom: 5px" :label="$t('alarm.trigger.TriggerConditionYValue')">
                                      <a-input v-model:value="form.model['YValue']" autocomplete="autocomplete" >
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="24">
                                  <a-form-item :name="'TriggerKeepTime'" :rules="[{required:true,message:$t('alarm.trigger.TriggerKeepTime')}]" style="margin-bottom: 5px">
                                    <template #label><span >
                                      {{ $t('alarm.trigger.TriggerKeepTime') }}
                                      <a-tooltip :title="$t('alarm.trigger.TriggerKeepTimeTips')">
                                        <AppIcon name="question-circle-o">
                                        </AppIcon>
                                      </a-tooltip>
                                    </span></template>
                                    <a-input-number v-model:value="form.model['TriggerKeepTime']" style="width: 100%" :min="500" >
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="12">
                                  <a-form-item :name="'TriggerAlarmSwitch'" :rules="[{required:true,message:$t('alarm.trigger.TriggerAlarmSwitch')}]" style="margin-bottom: 20px" :label="$t('alarm.trigger.TriggerAlarmSwitch')">
                                    <a-switch v-model:checked="form.model['TriggerAlarmSwitch']"  @change="onTriggerAlarmSwitchChange">
                                      <template #checkedChildren><AppIcon name="check" >
                                      </AppIcon></template>
                                      <template #unCheckedChildren><AppIcon name="close" >
                                      </AppIcon></template>
                                    </a-switch>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <transition name="plus-icon">
                                <template v-if="TriggerAlarmSwitchStatus">
                                  <a-row :gutter="16">
                                    <section class="code-box">
                                      <section class="code-box-meta markdown">
                                        <h4>
                                          {{ $t('alarm.trigger.TriggerAlarmSwitch') }}</h4>
                                          <div class="code-box-actions">
                                            <a-col :span="24">
                                              <a-form-item :name="'AlarmLevel'" :rules="[{required:true,message:$t('dataModel.AlarmLevel')}]" :label="$t('dataModel.AlarmLevel')">
                                                <a-select v-model:value="form.model['AlarmLevel']" autocomplete="autocomplete" >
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
                                                        <a-form-item :name="'TriggerAlarmShowText'" :rules="[{required:true,message:$t('alarm.trigger.TriggerAlarmShowText')}]" style="margin-bottom: 0px" :label="$t('alarm.trigger.TriggerAlarmShowText')">
                                                          <a-textarea v-model:value="form.model['TriggerAlarmShowText']" :rows="4" >
                                                          </a-textarea>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="12">
                                                        <a-form-item :name="'TriggerAlarmHideText'" :rules="[{required:false,message:$t('alarm.trigger.TriggerAlarmHideText')}]" style="margin-bottom: 0px" :label="$t('alarm.trigger.TriggerAlarmHideText')">
                                                          <a-textarea v-model:value="form.model['TriggerAlarmHideText']" :rows="4" >
                                                          </a-textarea>
                                                        </a-form-item>
                                                      </a-col>
                                                    </div>
                                                  </section>
                                                </section>
                                              </a-row>
                                            </template>
                                          </transition>
                                          <a-row :gutter="16">
                                            <a-col :span="12">
                                              <a-form-item :name="'TriggerLinkageSwitch'" :rules="[{required:true,message:$t('alarm.trigger.TriggerLinkageSwitch')}]" style="margin-bottom: 20px" :label="$t('alarm.trigger.TriggerLinkageSwitch')">
                                                <a-switch v-model:checked="form.model['TriggerLinkageSwitch']"  @change="onTriggerLinkageSwitch">
                                                  <template #checkedChildren><AppIcon name="check" >
                                                  </AppIcon></template>
                                                  <template #unCheckedChildren><AppIcon name="close" >
                                                  </AppIcon></template>
                                                </a-switch>
                                              </a-form-item>
                                            </a-col>
                                          </a-row>
                                          <transition name="plus-icon">
                                            <template v-if="TriggerLinkageSwitchStatus">
                                              <a-row :gutter="16">
                                                <section class="code-box">
                                                  <section class="code-box-meta markdown">
                                                    <h4>
                                                      {{ $t('alarm.trigger.TriggerLinkageSwitch') }}</h4>
                                                      <div class="code-box-actions">
                                                        <a-col :span="24">
                                                          <a-form-item :name="'DeviceLinkModelData'" :rules="[{required:true,message:$t('alarm.trigger.DeviceLinkModelData')}]" style="margin-bottom: 0px" :label="$t('alarm.trigger.DeviceLinkModelData')">
                                                            <a-select v-model:value="form.model['DeviceLinkModelData']" show-search="" option-filter-prop="children" :filter-option="filterOption" >
                                                              <template :key="index" v-for="(item, index) in dataModelList">
                                                                <a-select-option :value="item.uuid" >
                                                                  {{ item.name }}</a-select-option>
                                                                </template>
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="24">
                                                            <a-form-item :name="'TriggerLinkageAlarmValue'" :rules="[{required:true,message:$t('alarm.trigger.TriggerLinkageAlarmValue')}]" style="margin-bottom: 0px" :label="$t('alarm.trigger.TriggerLinkageAlarmValue')">
                                                              <a-input v-model:value="form.model['TriggerLinkageAlarmValue']" >
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="24">
                                                            <a-form-item :name="'TriggerLinkageAlarmClearValue'" :rules="[{required:false,message:$t('alarm.trigger.TriggerLinkageAlarmClearValue')}]" style="margin-bottom: 0px" :label="$t('alarm.trigger.TriggerLinkageAlarmClearValue')">
                                                              <a-input v-model:value="form.model['TriggerLinkageAlarmClearValue']" >
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                        </div>
                                                      </section>
                                                    </section>
                                                  </a-row>
                                                </template>
                                              </transition>
                                            </a-form>
                                            <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                              <template v-if="isEdit">
                                                <a-button :style="{marginRight:'8px'}" type="primary" @click="EditTriggerBtn">
                                                  {{ $t('alarm.trigger.EditTriggerBtn') }}</a-button>
                                                </template>
                                                <template v-else>
                                                  <a-button :style="{marginRight:'8px'}" type="primary" @click="AddTriggerBtn">
                                                    {{ $t('alarm.trigger.AddTriggerBtn') }}</a-button>
                                                  </template>
                                                  <a-button @click="onClose">
                                                    {{ $t('device.CancelButton') }}</a-button>
                                                  </div>
                                                </a-drawer>
                                              </a-spin>
                                              <a-space class="operator">
                                                <a-button type="primary" icon="plus" @click="ShowAddTrigger('add')">
                                                  {{ $t('dataModel.newModel') }}</a-button>
                                                  <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetTriggerList">
                                                    {{ $t('dataModel.refModel') }}</a-button>
                                                  </a-space>
                                                  <div>
                                                    <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                      <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="TriggerName">
                                                        <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                                          <template #TriggerType="slotScope">
                                                            <div>
                                                              <template v-if="1==slotScope">
                                                                <span>
                                                                  {{ $t('alarm.trigger.TriggerLinkType') }}</span>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="2==slotScope">
                                                                    <span>
                                                                      {{ $t('alarm.trigger.TriggerAlarmType') }}</span>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="3==slotScope">
                                                                        <span>
                                                                          {{ $t('alarm.trigger.TriggerLinkAndAlarmType') }}</span>
                                                                        </template>
                                                                      </template>
                                                                    </template>
                                                                  </div>
                                                                </template>
                                                                <template #UpdatedAt="slotScope">
                                                                  <div>
                                                                    <span>
                                                                      {{formatDate(slotScope)}}</span>
                                                                    </div>
                                                                  </template>
                                                                  <template #action="slotScope, slotData">
                                                                    <div>
                                                                      <a style="cursor: pointer; color: #13C2C2" type="link" @click="gotoEditTrigger(slotData)">
                                                                        <AppIcon name="edit">
                                                                        </AppIcon>
                                                                        <span style="margin-left: 2px">
                                                                          {{ $t('alarm.trigger.Detail') }}</span>
                                                                        </a>
                                                                        |
                                                                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData)">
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
                                                                </div>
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
import * as monitorApi from "@/api/services/MonitorApi";
import * as snmpApi from "@/api/services/SnmpApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "trigger" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const pagination = __ref(undefined);
const editTriggerID = __ref(undefined);
const dataModelList = __ref(undefined);
const dataLinkModelList = __ref(undefined);
const ShowRegisterLoading = __ref(undefined);
const supportDeviceList = __ref(undefined);
const supportLinkDeviceList = __ref(undefined);
const supportDeviceModelList = __ref(undefined);
const supportLinkDeviceModelList = __ref(undefined);
const visible = __ref(undefined);
const isEdit = __ref(undefined);
const DeviceType = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const TriggerAlarmSwitchStatus = __ref(undefined);
const TriggerLinkageSwitchStatus = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const conditionExpress = __ref(undefined);
const selectedRows = __ref(undefined);
function onTriggerAlarmSwitchChange(itemValue) {
  __vm.TriggerAlarmSwitchStatus = itemValue;
}
function onTriggerLinkageSwitch(currentValue) {
  __vm.TriggerLinkageSwitchStatus = currentValue;
}
function getDeviceDataModel(fieldValue, entryValue) {
  var muidRecord: Record<string, DynamicValue> = {
    muid: entryValue,
    type: __vm.DeviceType
  };
  fieldValue == 1 ? __vm.dataModelList = [] : __vm.dataLinkModelList = [];
  var componentInstance = __vm;
  return __vm.messageShowLoad = true, snmpApi.snmpmodelgetmibsSecondary(muidRecord).then(function (response?: DynamicValue) {
    if (componentInstance.messageShowLoad = false, response.data.mibs.length > 0) {
      for (var resultRecord: DynamicValue = {}, numericValue = 0; numericValue < response.data.mibs.length; numericValue++) {
        resultRecord.id = numericValue.toString();
        resultRecord.name = response.data.mibs[numericValue].name;
        resultRecord.uuid = response.data.mibs[numericValue].uuid;
        fieldValue == 1 ? componentInstance.dataModelList.push(resultRecord) : componentInstance.dataLinkModelList.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function changeDeviceType(dataValue) {
  return __vm.DeviceType = dataValue, __vm.dataModelList = [], __vm.supportDeviceModelList = [], __vm.isEdit != 1 && __vm.form.setFieldsValue({
    DeviceModel: "",
    DeviceModelData: ""
  }), __vm.getModelList(1);
}
function changeDeviceModel(optionValue) {
  return __vm.dataModelList = [], __vm.isEdit != 1 && __vm.form.setFieldsValue({
    DeviceModelData: ""
  }), __vm.getDeviceDataModel(1, optionValue);
}
function changeCondition(inputValue) {
  __vm.conditionExpress = inputValue;
}
function getSupportDevice() {
  var componentInstanceSecondary = __vm;
  monitorApi.supportDevice().then(function (responseSecondary?: DynamicValue) {
    componentInstanceSecondary.supportDeviceList = responseSecondary.data.list;
    componentInstanceSecondary.supportLinkDeviceList = responseSecondary.data.list;
  });
}
function getModelList(resultValue) {
  var componentInstanceTertiary = __vm;
  resultValue == 1 ? __vm.supportDeviceModelList = [] : (resultValue == 2 || (__vm.supportDeviceModelList = []), __vm.supportLinkDeviceModelList = []);
  var entityRecord: Record<string, DynamicValue> = {
    type: __vm.DeviceType
  };
  return snmpApi.snmpmodellist(entityRecord).then(function (responseTertiary?: DynamicValue) {
    var resultRecordSecondary: DynamicValue = {};
    if (null != responseTertiary.data.list) {
      for (var numericValueSecondary = 0; numericValueSecondary < responseTertiary.data.list.length; numericValueSecondary++) {
        resultRecordSecondary.uuid = responseTertiary.data.list[numericValueSecondary].uuid;
        resultRecordSecondary.modelName = responseTertiary.data.list[numericValueSecondary].name;
        resultValue == 1 ? componentInstanceTertiary.supportDeviceModelList.push(resultRecordSecondary) : (resultValue == 2 || componentInstanceTertiary.supportDeviceModelList.push(resultRecordSecondary), componentInstanceTertiary.supportLinkDeviceModelList.push(resultRecordSecondary));
        resultRecordSecondary = {};
      }
    }
  });
}
function filterOption(toLowerCaseValue, componentOptionsValue) {
  return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
}
function deleteRecord(iDValue) {
  var iDRecord: Record<string, DynamicValue> = {
      ID: parseInt(iDValue.ID),
      name: iDValue.TriggerName
    },
    componentInstanceQuaternary = __vm;
  alarmApi.alarmTriggerDel(iDRecord).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 0 ? (componentInstanceQuaternary.dataSource = componentInstanceQuaternary.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.ID !== iDValue.ID;
    }), componentInstanceQuaternary.selectedRows = componentInstanceQuaternary.selectedRows.filter(function (entryItemSecondary?: DynamicValue) {
      return entryItemSecondary.ID !== iDValue.ID;
    })) : responseQuaternary.data.code == 2004 && __message.error(componentInstanceQuaternary.$t("dataModel.modelBand"));
  }).catch(function () {
    __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
  });
}
function ShowAddTrigger() {
  __vm.form.setFieldsValue({
    TriggerAddName: "",
    DeviceType: "",
    DeviceModel: "",
    DeviceModelData: "",
    TriggerCondition: "",
    XValue: "",
    TriggerAlarmShowText: "",
    TriggerAlarmHideText: "",
    TriggerAlarmSwitch: false,
    TriggerLinkageSwitch: false
  });
  __vm.TriggerAlarmSwitchStatus = false;
  __vm.TriggerLinkageSwitchStatus = false;
  __vm.visible = true;
  __vm.isEdit = false;
}
function AddTriggerBtn() {
  var componentInstanceQuinary = __vm;
  __vm.TriggerAlarmSwitchStatus != 0 || __vm.TriggerLinkageSwitchStatus != 0 ? __vm.form.validateFields(function (selectedValue?: DynamicValue) {
    if (!selectedValue) {
      var triggerNameRecord: Record<string, DynamicValue> = {
        TriggerName: componentInstanceQuinary.form.getFieldValue("TriggerAddName"),
        TriggerDeviceModelUuid: componentInstanceQuinary.form.getFieldValue("DeviceModel"),
        TriggerModelDataUuid: componentInstanceQuinary.form.getFieldValue("DeviceModelData"),
        TriggerCondition: componentInstanceQuinary.form.getFieldValue("TriggerCondition"),
        TriggerDeviceType: parseInt(componentInstanceQuinary.form.getFieldValue("DeviceType")),
        TriggerXValue: componentInstanceQuinary.form.getFieldValue("XValue"),
        TriggerKeepTime: parseInt(componentInstanceQuinary.form.getFieldValue("TriggerKeepTime"))
      };
      if ("&&" != triggerNameRecord.TriggerCondition && "||" != triggerNameRecord.TriggerCondition || (triggerNameRecord.TriggerYValue = componentInstanceQuinary.form.getFieldValue("YValue")), componentInstanceQuinary.TriggerAlarmSwitchStatus && (triggerNameRecord.TriggerAlarmShowText = componentInstanceQuinary.form.getFieldValue("TriggerAlarmShowText"), triggerNameRecord.TriggerAlarmHideText = componentInstanceQuinary.form.getFieldValue("TriggerAlarmHideText"), triggerNameRecord.TriggerAlarmLevel = parseInt(componentInstanceQuinary.form.getFieldValue("AlarmLevel"))), componentInstanceQuinary.TriggerLinkageSwitchStatus && (triggerNameRecord.TriggerLinkDeviceType = parseInt(componentInstanceQuinary.form.getFieldValue("DeviceType")), triggerNameRecord.TriggerLinkdeviceModelUuid = componentInstanceQuinary.form.getFieldValue("DeviceModel"), triggerNameRecord.TriggerLinkModelDataUuid = componentInstanceQuinary.form.getFieldValue("DeviceLinkModelData"), triggerNameRecord.TriggerLinkageAlarmValue = componentInstanceQuinary.form.getFieldValue("TriggerLinkageAlarmValue"), triggerNameRecord.TriggerLinkageAlarmClearValue = componentInstanceQuinary.form.getFieldValue("TriggerLinkageAlarmClearValue")), componentInstanceQuinary.TriggerAlarmSwitchStatus == 1 && componentInstanceQuinary.TriggerLinkageSwitchStatus == 1) triggerNameRecord.TriggerType = 3;else {
        if (componentInstanceQuinary.TriggerLinkageSwitchStatus) triggerNameRecord.TriggerType = 1;else {
          if (!componentInstanceQuinary.TriggerAlarmSwitchStatus) return void __message.error(componentInstanceQuinary.$t("alarm.trigger.TriggerParamsError"), 3);
          triggerNameRecord.TriggerType = 2;
        }
      }
      var localValue = componentInstanceQuinary;
      alarmApi.alarmTriggerAdd(triggerNameRecord).then(function (responseQuinary?: DynamicValue) {
        responseQuinary.data.code == 0 ? (localValue.GetTriggerList(), localValue.visible = false, __message.success(localValue.$t("alarm.trigger.AddSuccess"), 3)) : responseQuinary.data.code == 3001 ? __message.error(localValue.$t("alarm.trigger.NameExist"), 3) : responseQuinary.data.code == 3004 ? __message.error(localValue.$t("alarm.trigger.BangDing"), 3) : __message.error(localValue.$t("alarm.trigger.AddFailed"), 3);
      }).catch(function () {
        __message.error(localValue.$t("loginPage.serverError"), 3);
      });
    }
  }) : __message.error(__vm.$t("alarm.trigger.TriggerParamsError"), 3);
}
function EditTriggerBtn() {
  var componentInstanceSenary = __vm;
  __vm.TriggerAlarmSwitchStatus != 0 || __vm.TriggerLinkageSwitchStatus != 0 ? __vm.form.validateFields(function (cellValue?: DynamicValue) {
    if (!cellValue) {
      var iDRecordSecondary: Record<string, DynamicValue> = {
        ID: parseInt(componentInstanceSenary.editTriggerID),
        TriggerName: componentInstanceSenary.form.getFieldValue("TriggerAddName"),
        TriggerDeviceModelUuid: componentInstanceSenary.form.getFieldValue("DeviceModel"),
        TriggerModelDataUuid: componentInstanceSenary.form.getFieldValue("DeviceModelData"),
        TriggerCondition: componentInstanceSenary.form.getFieldValue("TriggerCondition"),
        TriggerDeviceType: parseInt(componentInstanceSenary.form.getFieldValue("DeviceType")),
        TriggerXValue: componentInstanceSenary.form.getFieldValue("XValue"),
        TriggerKeepTime: parseInt(componentInstanceSenary.form.getFieldValue("TriggerKeepTime"))
      };
      "&&" != iDRecordSecondary.TriggerCondition && "||" != iDRecordSecondary.TriggerCondition || (iDRecordSecondary.TriggerYValue = componentInstanceSenary.form.getFieldValue("YValue"));
      componentInstanceSenary.TriggerAlarmSwitchStatus && (iDRecordSecondary.TriggerAlarmShowText = componentInstanceSenary.form.getFieldValue("TriggerAlarmShowText"), iDRecordSecondary.TriggerAlarmHideText = componentInstanceSenary.form.getFieldValue("TriggerAlarmHideText"), iDRecordSecondary.TriggerAlarmLevel = parseInt(componentInstanceSenary.form.getFieldValue("AlarmLevel")));
      componentInstanceSenary.TriggerLinkageSwitchStatus && (iDRecordSecondary.TriggerLinkDeviceType = parseInt(componentInstanceSenary.form.getFieldValue("DeviceType")), iDRecordSecondary.TriggerLinkdeviceModelUuid = componentInstanceSenary.form.getFieldValue("DeviceModel"), iDRecordSecondary.TriggerLinkModelDataUuid = componentInstanceSenary.form.getFieldValue("DeviceLinkModelData"), iDRecordSecondary.TriggerLinkageAlarmValue = componentInstanceSenary.form.getFieldValue("TriggerLinkageAlarmValue"), iDRecordSecondary.TriggerLinkageAlarmClearValue = componentInstanceSenary.form.getFieldValue("TriggerLinkageAlarmClearValue"));
      componentInstanceSenary.TriggerAlarmSwitchStatus == 1 && componentInstanceSenary.TriggerLinkageSwitchStatus == 1 ? iDRecordSecondary.TriggerType = 3 : componentInstanceSenary.TriggerLinkageSwitchStatus ? iDRecordSecondary.TriggerType = 1 : componentInstanceSenary.TriggerAlarmSwitchStatus && (iDRecordSecondary.TriggerType = 2);
      var currentValueSecondary = componentInstanceSenary;
      alarmApi.alarmTriggerEdit(iDRecordSecondary).then(function (responseSenary?: DynamicValue) {
        responseSenary.data.code == 0 ? (currentValueSecondary.GetTriggerList(), currentValueSecondary.visible = false, __message.success(currentValueSecondary.$t("alarm.trigger.EditSuccess"), 3)) : responseSenary.data.code == 3001 ? __message.error(currentValueSecondary.$t("alarm.trigger.NameExist"), 3) : responseSenary.data.code == 3002 ? __message.error(currentValueSecondary.$t("alarm.trigger.AddFailed"), 3) : responseSenary.data.code == 3004 ? __message.error(currentValueSecondary.$t("alarm.trigger.BangDing"), 3) : __message.error(currentValueSecondary.$t("alarm.trigger.AddFailed"), 3);
      }).catch(function () {
        __message.error(currentValueSecondary.$t("loginPage.serverError"), 3);
      });
    }
  }) : __message.error(__vm.$t("alarm.trigger.TriggerParamsError"), 3);
}
function GetTriggerList() {
  var componentInstanceSeptenary = __vm;
  __vm.dataSource = [];
  __vm.messageShowLoad = true;
  alarmApi.getAlarmTriggerList().then(function (responseSeptenary?: DynamicValue) {
    componentInstanceSeptenary.messageShowLoad = false;
    responseSeptenary.data.code == 0 && (componentInstanceSeptenary.dataSource = responseSeptenary.data.list);
  }).catch(function () {
    componentInstanceSeptenary.messageShowLoad = false;
    __message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
  });
}
function gotoEditTrigger(iDValueSecondary) {
  var componentInstanceOctonary = __vm;
  __vm.isEdit = true;
  __vm.editTriggerID = iDValueSecondary.ID;
  __vm.ShowRegisterLoading = true;
  iDValueSecondary.TriggerType == 3 ? (__vm.TriggerAlarmSwitchStatus = true, __vm.TriggerLinkageSwitchStatus = true) : iDValueSecondary.TriggerType == 1 ? (__vm.TriggerAlarmSwitchStatus = false, __vm.TriggerLinkageSwitchStatus = true) : iDValueSecondary.TriggerType == 2 && (__vm.TriggerLinkageSwitchStatus = false, __vm.TriggerAlarmSwitchStatus = true);
  __vm.conditionExpress = iDValueSecondary.TriggerCondition;
  __vm.visible = true;
  __vm.changeDeviceType(iDValueSecondary.TriggerDeviceType).then(function () {
    return componentInstanceOctonary.changeDeviceModel(iDValueSecondary.TriggerDeviceModelUuid);
  }).then(function () {
    componentInstanceOctonary.applyEditFormValues(iDValueSecondary);
  }).catch(function () {
    componentInstanceOctonary.applyEditFormValues(iDValueSecondary);
  });
}
function applyEditFormValues(triggerNameValue) {
  __vm.form.setFieldsValue({
    TriggerAddName: triggerNameValue.TriggerName,
    DeviceType: triggerNameValue.TriggerDeviceType,
    DeviceModel: triggerNameValue.TriggerDeviceModelUuid,
    DeviceModelData: triggerNameValue.TriggerModelDataUuid,
    TriggerCondition: triggerNameValue.TriggerCondition,
    XValue: triggerNameValue.TriggerXValue,
    TriggerKeepTime: triggerNameValue.TriggerKeepTime.toString()
  });
  "&&" != triggerNameValue.TriggerCondition && "||" != triggerNameValue.TriggerCondition || __vm.form.setFieldsValue({
    YValue: triggerNameValue.TriggerYValue
  });
  triggerNameValue.TriggerType == 3 ? __vm.form.setFieldsValue({
    TriggerAlarmSwitch: true,
    TriggerLinkageSwitch: true,
    TriggerAlarmShowText: triggerNameValue.TriggerAlarmShowText,
    TriggerAlarmHideText: triggerNameValue.TriggerAlarmHideText,
    AlarmLevel: triggerNameValue.TriggerAlarmLevel.toString(),
    DeviceLinkModelData: triggerNameValue.TriggerLinkModelDataUuid,
    TriggerLinkageAlarmValue: triggerNameValue.TriggerLinkageAlarmValue,
    TriggerLinkageAlarmClearValue: triggerNameValue.TriggerLinkageAlarmClearValue
  }) : triggerNameValue.TriggerType == 1 ? __vm.form.setFieldsValue({
    TriggerAlarmSwitch: false,
    TriggerLinkageSwitch: true,
    DeviceLinkModelData: triggerNameValue.TriggerLinkModelDataUuid,
    TriggerLinkageAlarmValue: triggerNameValue.TriggerLinkageAlarmValue,
    TriggerLinkageAlarmClearValue: triggerNameValue.TriggerLinkageAlarmClearValue
  }) : triggerNameValue.TriggerType == 2 && __vm.form.setFieldsValue({
    TriggerAlarmSwitch: true,
    TriggerLinkageSwitch: false,
    TriggerAlarmShowText: triggerNameValue.TriggerAlarmShowText,
    TriggerAlarmHideText: triggerNameValue.TriggerAlarmHideText,
    AlarmLevel: triggerNameValue.TriggerAlarmLevel.toString()
  });
  __vm.ShowRegisterLoading = false;
}
function afterVisibleChange(rowValue) {
  rowValue || (__vm.edit = false);
}
function onClose() {
  __vm.visible = false;
}
function formatDate(fieldValueSecondary) {
  return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get editTriggerID() {return editTriggerID.value;},
  set editTriggerID(v: DynamicValue) {editTriggerID.value = v;},
  get dataModelList() {return dataModelList.value;},
  set dataModelList(v: DynamicValue) {dataModelList.value = v;},
  get dataLinkModelList() {return dataLinkModelList.value;},
  set dataLinkModelList(v: DynamicValue) {dataLinkModelList.value = v;},
  get ShowRegisterLoading() {return ShowRegisterLoading.value;},
  set ShowRegisterLoading(v: DynamicValue) {ShowRegisterLoading.value = v;},
  get supportDeviceList() {return supportDeviceList.value;},
  set supportDeviceList(v: DynamicValue) {supportDeviceList.value = v;},
  get supportLinkDeviceList() {return supportLinkDeviceList.value;},
  set supportLinkDeviceList(v: DynamicValue) {supportLinkDeviceList.value = v;},
  get supportDeviceModelList() {return supportDeviceModelList.value;},
  set supportDeviceModelList(v: DynamicValue) {supportDeviceModelList.value = v;},
  get supportLinkDeviceModelList() {return supportLinkDeviceModelList.value;},
  set supportLinkDeviceModelList(v: DynamicValue) {supportLinkDeviceModelList.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get DeviceType() {return DeviceType.value;},
  set DeviceType(v: DynamicValue) {DeviceType.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get advanced() {return advanced.value;},
  set advanced(v: DynamicValue) {advanced.value = v;},
  get TriggerAlarmSwitchStatus() {return TriggerAlarmSwitchStatus.value;},
  set TriggerAlarmSwitchStatus(v: DynamicValue) {TriggerAlarmSwitchStatus.value = v;},
  get TriggerLinkageSwitchStatus() {return TriggerLinkageSwitchStatus.value;},
  set TriggerLinkageSwitchStatus(v: DynamicValue) {TriggerLinkageSwitchStatus.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get conditionExpress() {return conditionExpress.value;},
  set conditionExpress(v: DynamicValue) {conditionExpress.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get form() {return form;},
  onTriggerAlarmSwitchChange: onTriggerAlarmSwitchChange,
  onTriggerLinkageSwitch: onTriggerLinkageSwitch,
  getDeviceDataModel: getDeviceDataModel,
  changeDeviceType: changeDeviceType,
  changeDeviceModel: changeDeviceModel,
  changeCondition: changeCondition,
  getSupportDevice: getSupportDevice,
  getModelList: getModelList,
  filterOption: filterOption,
  deleteRecord: deleteRecord,
  ShowAddTrigger: ShowAddTrigger,
  AddTriggerBtn: AddTriggerBtn,
  EditTriggerBtn: EditTriggerBtn,
  GetTriggerList: GetTriggerList,
  gotoEditTrigger: gotoEditTrigger,
  applyEditFormValues: applyEditFormValues,
  afterVisibleChange: afterVisibleChange,
  onClose: onClose,
  formatDate: formatDate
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
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
editTriggerID.value = 0;
dataModelList.value = [];
dataLinkModelList.value = [];
ShowRegisterLoading.value = false;
supportDeviceList.value = [];
supportLinkDeviceList.value = [];
supportDeviceModelList.value = [];
supportLinkDeviceModelList.value = [];
visible.value = false;
isEdit.value = false;
DeviceType.value = 0;
messageShowLoad.value = false;
advanced.value = true;
TriggerAlarmSwitchStatus.value = false;
TriggerLinkageSwitchStatus.value = false;
refIconLoading.value = false;
columns.value = [{
  width: "20%",
  slotName: "alarm.trigger.TriggerAddName",
  scopedSlots: {
    customRender: "TriggerName",
    title: "alarm.trigger.TriggerAddName"
  },
  dataIndex: "TriggerName"
}, {
  slotName: "alarm.trigger.TriggerType",
  width: "10%",
  scopedSlots: {
    customRender: "TriggerType",
    title: "alarm.trigger.TriggerType"
  },
  dataIndex: "TriggerType"
}, {
  slotName: "alarm.trigger.TriggerCondition",
  width: "10%",
  scopedSlots: {
    customRender: "TriggerCondition",
    title: "alarm.trigger.TriggerCondition"
  },
  dataIndex: "TriggerCondition"
}, {
  slotName: "alarm.trigger.TriggerUpdatedAt",
  width: "10%",
  scopedSlots: {
    customRender: "UpdatedAt",
    title: "alarm.trigger.TriggerUpdatedAt"
  },
  dataIndex: "UpdatedAt"
}, {
  slotName: "dataModel.modelTableOpt",
  width: "10%",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
dataSource.value = [];
conditionExpress.value = "";
selectedRows.value = [];
(form as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "TriggerAlarmSwitch": false, "TriggerLinkageSwitch": false });
__onMounted(function () {
  __vm.getSupportDevice();
});
__onActivated(function () {
  __vm._hasBeenActivated && __vm.getSupportDevice();
  __vm._hasBeenActivated = true;
});
(() => {
  __vm.dataSource = [];
  __vm.getModelList(0);
  __vm.GetTriggerList();
})();
defineExpose(__vm);</script>
<style src="@/styles/views/ops/ModelTrigger.css"></style>
