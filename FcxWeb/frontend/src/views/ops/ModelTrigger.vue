<template>

<a-card class="view-model-trigger">
  <a-spin wrapper-class-name="u-z-index-9999-margin-right-neg300px" size="large" :spinning="ShowRegisterLoading" tip="Loading...">
    <a-drawer :title="$t('alarm.trigger.addTriggerTitle')" :width="720" :open="visible" root-class-name="drawer-body-bottom-80" @after-open-change="afterVisibleChange" @close="onClose">
      <a-form ref="__form_ref_form" :model="form.model"  layout="vertical">
        <a-row :gutter="16">
          <a-col :span="24">
            <a-form-item class="u-margin-bottom-5px" :name="'TriggerAddName'" :rules="[{required:true,message:$t('alarm.trigger.TriggerAddName'),whitespace:true}]" :label="$t('alarm.trigger.TriggerAddName')">
              <a-input v-model:value="form.model['TriggerAddName']" autocomplete="autocomplete" >
              </a-input>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="8">
            <a-form-item class="u-margin-bottom-5px" :name="'DeviceType'" :rules="[{required:true,message:$t('alarm.trigger.DeviceType')}]" :label="$t('alarm.trigger.DeviceType')">
              <a-select v-model:value="form.model['DeviceType']" :disabled="isEdit"  @change="changeDeviceType">
                <template :key="index" v-for="(item, index) in supportDeviceList">
                  <a-select-option :value="item.type" >
                    {{ $t(item.name) }}</a-select-option>
                  </template>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item class="u-margin-bottom-5px" :name="'DeviceModel'" :rules="[{required:true,message:$t('alarm.trigger.DeviceModel')}]" :label="$t('alarm.trigger.DeviceModel')">
                <a-select v-model:value="form.model['DeviceModel']" allowClear="" :disabled="isEdit"  @change="changeDeviceModel">
                  <template :key="index" v-for="(item, index) in supportDeviceModelList">
                    <a-select-option :value="item.uuid" >
                      {{ item.modelName }}</a-select-option>
                    </template>
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col :span="8">
                <a-form-item class="u-margin-bottom-5px" :name="'DeviceModelData'" :rules="[{required:true,message:$t('alarm.trigger.DeviceModel')}]" :label="$t('alarm.trigger.DeviceModelData')">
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
                  <a-form-item class="u-margin-bottom-5px" :name="'TriggerCondition'" :rules="[{required:true,message:$t('alarm.trigger.TriggerCondition')}]" :label="$t('alarm.trigger.TriggerCondition')">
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
                                  <a-form-item class="u-margin-bottom-5px" :name="'XValue'" :rules="[{required:true,message:$t('alarm.trigger.TriggerConditionXValue'),whitespace:true}]" :label="$t('alarm.trigger.TriggerConditionXValue')">
                                    <a-input v-model:value="form.model['XValue']" autocomplete="autocomplete" >
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                                <template v-if="'&amp;&amp;'==conditionExpress||'||'==conditionExpress">
                                  <a-col :span="8">
                                    <a-form-item class="u-margin-bottom-5px" :name="'YValue'" :rules="[{required:true,message:$t('alarm.trigger.TriggerConditionYValue'),whitespace:true}]" :label="$t('alarm.trigger.TriggerConditionYValue')">
                                      <a-input v-model:value="form.model['YValue']" autocomplete="autocomplete" >
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="24">
                                  <a-form-item class="u-margin-bottom-5px" :name="'TriggerKeepTime'" :rules="[{required:true,message:$t('alarm.trigger.TriggerKeepTime')}]" :label="$t('alarm.trigger.TriggerKeepTime')" :tooltip="$t('alarm.trigger.TriggerKeepTimeTips')">
                                    <a-input-number class="u-width-100pct" v-model:value="form.model['TriggerKeepTime']" :min="500" >
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="12">
                                  <a-form-item class="u-margin-bottom-20px" :name="'TriggerAlarmSwitch'" :rules="[{required:true,message:$t('alarm.trigger.TriggerAlarmSwitch')}]" :label="$t('alarm.trigger.TriggerAlarmSwitch')">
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
                                                        <a-form-item class="u-margin-bottom-0px" :name="'TriggerAlarmShowText'" :rules="[{required:true,message:$t('alarm.trigger.TriggerAlarmShowText')}]" :label="$t('alarm.trigger.TriggerAlarmShowText')">
                                                          <a-textarea v-model:value="form.model['TriggerAlarmShowText']" :rows="4" >
                                                          </a-textarea>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="12">
                                                        <a-form-item class="u-margin-bottom-0px" :name="'TriggerAlarmHideText'" :rules="[{required:false,message:$t('alarm.trigger.TriggerAlarmHideText')}]" :label="$t('alarm.trigger.TriggerAlarmHideText')">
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
                                              <a-form-item class="u-margin-bottom-20px" :name="'TriggerLinkageSwitch'" :rules="[{required:true,message:$t('alarm.trigger.TriggerLinkageSwitch')}]" :label="$t('alarm.trigger.TriggerLinkageSwitch')">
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
                                                          <a-form-item class="u-margin-bottom-0px" :name="'DeviceLinkModelData'" :rules="[{required:true,message:$t('alarm.trigger.DeviceLinkModelData')}]" :label="$t('alarm.trigger.DeviceLinkModelData')">
                                                            <a-select v-model:value="form.model['DeviceLinkModelData']" show-search="" option-filter-prop="children" :filter-option="filterOption" >
                                                              <template :key="index" v-for="(item, index) in dataModelList">
                                                                <a-select-option :value="item.uuid" >
                                                                  {{ item.name }}</a-select-option>
                                                                </template>
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="24">
                                                            <a-form-item class="u-margin-bottom-0px" :name="'TriggerLinkageAlarmValue'" :rules="[{required:true,message:$t('alarm.trigger.TriggerLinkageAlarmValue')}]" :label="$t('alarm.trigger.TriggerLinkageAlarmValue')">
                                                              <a-input v-model:value="form.model['TriggerLinkageAlarmValue']" >
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="24">
                                                            <a-form-item class="u-margin-bottom-0px" :name="'TriggerLinkageAlarmClearValue'" :rules="[{required:false,message:$t('alarm.trigger.TriggerLinkageAlarmClearValue')}]" :label="$t('alarm.trigger.TriggerLinkageAlarmClearValue')">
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
                                            <div class="drawer-footer-bar">
                                              <template v-if="isEdit">
                                                <a-button class="u-margin-right-8px" type="primary" @click="EditTriggerBtn">
                                                  {{ $t('alarm.trigger.EditTriggerBtn') }}</a-button>
                                                </template>
                                                <template v-else>
                                                  <a-button class="u-margin-right-8px" type="primary" @click="AddTriggerBtn">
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
                                                    <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                                                      <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="TriggerName">
                                                        <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                                          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;TriggerType&quot;) || column.key === &quot;TriggerType&quot; || column.dataIndex === &quot;TriggerType&quot; || column.slotName === &quot;TriggerType&quot;">
                                                            <div>
                                                              <template v-if="1==text">
                                                                <span>
                                                                  {{ $t('alarm.trigger.TriggerLinkType') }}</span>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="2==text">
                                                                    <span>
                                                                      {{ $t('alarm.trigger.TriggerAlarmType') }}</span>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="3==text">
                                                                        <span>
                                                                          {{ $t('alarm.trigger.TriggerLinkAndAlarmType') }}</span>
                                                                        </template>
                                                                      </template>
                                                                    </template>
                                                                  </div>
                                                                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;UpdatedAt&quot;) || column.key === &quot;UpdatedAt&quot; || column.dataIndex === &quot;UpdatedAt&quot; || column.slotName === &quot;UpdatedAt&quot;">
                                                                  <div>
                                                                    <span>
                                                                      {{formatDate(text)}}</span>
                                                                    </div>
                                                                            </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                                                    <div>
                                                                      <a class="u-cursor-pointer-color-13c2c2" type="link" @click="gotoEditTrigger(record)">
                                                                        <AppIcon name="edit">
                                                                        </AppIcon>
                                                                        <span class="u-margin-left-2px">
                                                                          {{ $t('alarm.trigger.Detail') }}</span>
                                                                        </a>
                                                                        |
                                                                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record)">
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
                                                                </div>
                                                              </a-card>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as monitorApi from "@/api/services/MonitorApi";
import * as snmpApi from "@/api/services/SnmpApi";
import * as alarmApi from "@/api/services/AlarmApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "trigger" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const pagination = ref(undefined);
const editTriggerID = ref(undefined);
const dataModelList = ref(undefined);
const dataLinkModelList = ref(undefined);
const ShowRegisterLoading = ref(undefined);
const supportDeviceList = ref(undefined);
const supportLinkDeviceList = ref(undefined);
const supportDeviceModelList = ref(undefined);
const supportLinkDeviceModelList = ref(undefined);
const visible = ref(undefined);
const isEdit = ref(undefined);
const DeviceType = ref(undefined);
const messageShowLoad = ref(undefined);
const advanced = ref(undefined);
const TriggerAlarmSwitchStatus = ref(undefined);
const TriggerLinkageSwitchStatus = ref(undefined);
const refIconLoading = ref(undefined);
const columns = ref(undefined);
const dataSource = ref(undefined);
const conditionExpress = ref(undefined);
const selectedRows = ref(undefined);
function onTriggerAlarmSwitchChange(itemValue) {
  state.TriggerAlarmSwitchStatus = itemValue;
}
function onTriggerLinkageSwitch(fieldValue) {
  state.TriggerLinkageSwitchStatus = fieldValue;
}
function getDeviceDataModel(fieldValue, entryValue) {
  var muidRecord: Record<string, DynamicValue> = {
    muid: entryValue,
    type: state.DeviceType
  };
  fieldValue == 1 ? state.dataModelList = [] : state.dataLinkModelList = [];
  return state.messageShowLoad = true, snmpApi.snmpmodelgetmibsForDevice(muidRecord).then(function (response?: DynamicValue) {
    if (state.messageShowLoad = false, response.data.mibs.length > 0) {
      for (var resultRecord: DynamicValue = {}, numericValue = 0; numericValue < response.data.mibs.length; numericValue++) {
        resultRecord.id = numericValue.toString();
        resultRecord.name = response.data.mibs[numericValue].name;
        resultRecord.uuid = response.data.mibs[numericValue].uuid;
        fieldValue == 1 ? state.dataModelList.push(resultRecord) : state.dataLinkModelList.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function changeDeviceType(dataValue) {
  return state.DeviceType = dataValue, state.dataModelList = [], state.supportDeviceModelList = [], state.isEdit != 1 && state.form.setFieldsValue({
    DeviceModel: "",
    DeviceModelData: ""
  }), state.getModelList(1);
}
function changeDeviceModel(optionValue) {
  return state.dataModelList = [], state.isEdit != 1 && state.form.setFieldsValue({
    DeviceModelData: ""
  }), state.getDeviceDataModel(1, optionValue);
}
function changeCondition(inputValue) {
  state.conditionExpress = inputValue;
}
function getSupportDevice() {
  monitorApi.supportDevice().then(function (response) {
    state.supportDeviceList = response.data.list;
    state.supportLinkDeviceList = response.data.list;
  });
}
function getModelList(resultValue) {
  resultValue == 1 ? state.supportDeviceModelList = [] : (resultValue == 2 || (state.supportDeviceModelList = []), state.supportLinkDeviceModelList = []);
  var entityRecord: Record<string, DynamicValue> = {
    type: state.DeviceType
  };
  return snmpApi.snmpmodellist(entityRecord).then(function (response) {
    var resultRecord = {};
    if (null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.uuid = response.data.list[numericValue].uuid;
        resultRecord.modelName = response.data.list[numericValue].name;
        resultValue == 1 ? state.supportDeviceModelList.push(resultRecord) : (resultValue == 2 || state.supportDeviceModelList.push(resultRecord), state.supportLinkDeviceModelList.push(resultRecord));
        resultRecord = {};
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
    };
  alarmApi.alarmTriggerDel(iDRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.dataSource = state.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.ID !== iDValue.ID;
    }), state.selectedRows = state.selectedRows.filter(function (entryItem) {
      return entryItem.ID !== iDValue.ID;
    })) : response.data.code == 2004 && message.error(state.$t("dataModel.modelBand"));
  }).catch(function () {
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function ShowAddTrigger() {
  state.form.setFieldsValue({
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
  state.TriggerAlarmSwitchStatus = false;
  state.TriggerLinkageSwitchStatus = false;
  state.visible = true;
  state.isEdit = false;
}
function AddTriggerBtn() {
  state.TriggerAlarmSwitchStatus != 0 || state.TriggerLinkageSwitchStatus != 0 ? state.form.validateFields(function (selectedValue?: DynamicValue) {
    if (!selectedValue) {
      var triggerNameRecord: Record<string, DynamicValue> = {
        TriggerName: state.form.getFieldValue("TriggerAddName"),
        TriggerDeviceModelUuid: state.form.getFieldValue("DeviceModel"),
        TriggerModelDataUuid: state.form.getFieldValue("DeviceModelData"),
        TriggerCondition: state.form.getFieldValue("TriggerCondition"),
        TriggerDeviceType: parseInt(state.form.getFieldValue("DeviceType")),
        TriggerXValue: state.form.getFieldValue("XValue"),
        TriggerKeepTime: parseInt(state.form.getFieldValue("TriggerKeepTime"))
      };
      if ("&&" != triggerNameRecord.TriggerCondition && "||" != triggerNameRecord.TriggerCondition || (triggerNameRecord.TriggerYValue = state.form.getFieldValue("YValue")), state.TriggerAlarmSwitchStatus && (triggerNameRecord.TriggerAlarmShowText = state.form.getFieldValue("TriggerAlarmShowText"), triggerNameRecord.TriggerAlarmHideText = state.form.getFieldValue("TriggerAlarmHideText"), triggerNameRecord.TriggerAlarmLevel = parseInt(state.form.getFieldValue("AlarmLevel"))), state.TriggerLinkageSwitchStatus && (triggerNameRecord.TriggerLinkDeviceType = parseInt(state.form.getFieldValue("DeviceType")), triggerNameRecord.TriggerLinkdeviceModelUuid = state.form.getFieldValue("DeviceModel"), triggerNameRecord.TriggerLinkModelDataUuid = state.form.getFieldValue("DeviceLinkModelData"), triggerNameRecord.TriggerLinkageAlarmValue = state.form.getFieldValue("TriggerLinkageAlarmValue"), triggerNameRecord.TriggerLinkageAlarmClearValue = state.form.getFieldValue("TriggerLinkageAlarmClearValue")), state.TriggerAlarmSwitchStatus == 1 && state.TriggerLinkageSwitchStatus == 1) triggerNameRecord.TriggerType = 3;else {
        if (state.TriggerLinkageSwitchStatus) triggerNameRecord.TriggerType = 1;else {
          if (!state.TriggerAlarmSwitchStatus) return void message.error(state.$t("alarm.trigger.TriggerParamsError"), 3);
          triggerNameRecord.TriggerType = 2;
        }
      }
      var localValue = state;
      alarmApi.alarmTriggerAdd(triggerNameRecord).then(function (response) {
        isSuccessCode(response.data.code) ? (localValue.GetTriggerList(), localValue.visible = false, message.success(localValue.$t("alarm.trigger.AddSuccess"), 3)) : response.data.code == 3001 ? message.error(localValue.$t("alarm.trigger.NameExist"), 3) : response.data.code == 3004 ? message.error(localValue.$t("alarm.trigger.BangDing"), 3) : message.error(localValue.$t("alarm.trigger.AddFailed"), 3);
      }).catch(function () {
        message.error(localValue.$t("loginPage.serverError"), 3);
      });
    }
  }) : message.error(state.$t("alarm.trigger.TriggerParamsError"), 3);
}
function EditTriggerBtn() {
  state.TriggerAlarmSwitchStatus != 0 || state.TriggerLinkageSwitchStatus != 0 ? state.form.validateFields(function (cellValue?: DynamicValue) {
    if (!cellValue) {
      var iDRecord = {
        ID: parseInt(state.editTriggerID),
        TriggerName: state.form.getFieldValue("TriggerAddName"),
        TriggerDeviceModelUuid: state.form.getFieldValue("DeviceModel"),
        TriggerModelDataUuid: state.form.getFieldValue("DeviceModelData"),
        TriggerCondition: state.form.getFieldValue("TriggerCondition"),
        TriggerDeviceType: parseInt(state.form.getFieldValue("DeviceType")),
        TriggerXValue: state.form.getFieldValue("XValue"),
        TriggerKeepTime: parseInt(state.form.getFieldValue("TriggerKeepTime"))
      };
      "&&" != iDRecord.TriggerCondition && "||" != iDRecord.TriggerCondition || (iDRecord.TriggerYValue = state.form.getFieldValue("YValue"));
      state.TriggerAlarmSwitchStatus && (iDRecord.TriggerAlarmShowText = state.form.getFieldValue("TriggerAlarmShowText"), iDRecord.TriggerAlarmHideText = state.form.getFieldValue("TriggerAlarmHideText"), iDRecord.TriggerAlarmLevel = parseInt(state.form.getFieldValue("AlarmLevel")));
      state.TriggerLinkageSwitchStatus && (iDRecord.TriggerLinkDeviceType = parseInt(state.form.getFieldValue("DeviceType")), iDRecord.TriggerLinkdeviceModelUuid = state.form.getFieldValue("DeviceModel"), iDRecord.TriggerLinkModelDataUuid = state.form.getFieldValue("DeviceLinkModelData"), iDRecord.TriggerLinkageAlarmValue = state.form.getFieldValue("TriggerLinkageAlarmValue"), iDRecord.TriggerLinkageAlarmClearValue = state.form.getFieldValue("TriggerLinkageAlarmClearValue"));
      state.TriggerAlarmSwitchStatus == 1 && state.TriggerLinkageSwitchStatus == 1 ? iDRecord.TriggerType = 3 : state.TriggerLinkageSwitchStatus ? iDRecord.TriggerType = 1 : state.TriggerAlarmSwitchStatus && (iDRecord.TriggerType = 2);
      var fieldValue = state;
      alarmApi.alarmTriggerEdit(iDRecord).then(function (response) {
        isSuccessCode(response.data.code) ? (fieldValue.GetTriggerList(), fieldValue.visible = false, message.success(fieldValue.$t("alarm.trigger.EditSuccess"), 3)) : response.data.code == 3001 ? message.error(fieldValue.$t("alarm.trigger.NameExist"), 3) : response.data.code == 3002 ? message.error(fieldValue.$t("alarm.trigger.AddFailed"), 3) : response.data.code == 3004 ? message.error(fieldValue.$t("alarm.trigger.BangDing"), 3) : message.error(fieldValue.$t("alarm.trigger.AddFailed"), 3);
      }).catch(function () {
        message.error(fieldValue.$t("loginPage.serverError"), 3);
      });
    }
  }) : message.error(state.$t("alarm.trigger.TriggerParamsError"), 3);
}
function GetTriggerList() {
  state.dataSource = [];
  state.messageShowLoad = true;
  alarmApi.getAlarmTriggerList().then(function (response) {
    state.messageShowLoad = false;
    isSuccessCode(response.data.code) && (state.dataSource = response.data.list);
  }).catch(function () {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function gotoEditTrigger(iDValue) {
  state.isEdit = true;
  state.editTriggerID = iDValue.ID;
  state.ShowRegisterLoading = true;
  iDValue.TriggerType == 3 ? (state.TriggerAlarmSwitchStatus = true, state.TriggerLinkageSwitchStatus = true) : iDValue.TriggerType == 1 ? (state.TriggerAlarmSwitchStatus = false, state.TriggerLinkageSwitchStatus = true) : iDValue.TriggerType == 2 && (state.TriggerLinkageSwitchStatus = false, state.TriggerAlarmSwitchStatus = true);
  state.conditionExpress = iDValue.TriggerCondition;
  state.visible = true;
  state.changeDeviceType(iDValue.TriggerDeviceType).then(function () {
    return state.changeDeviceModel(iDValue.TriggerDeviceModelUuid);
  }).then(function () {
    state.applyEditFormValues(iDValue);
  }).catch(function () {
    state.applyEditFormValues(iDValue);
  });
}
function applyEditFormValues(triggerNameValue) {
  state.form.setFieldsValue({
    TriggerAddName: triggerNameValue.TriggerName,
    DeviceType: triggerNameValue.TriggerDeviceType,
    DeviceModel: triggerNameValue.TriggerDeviceModelUuid,
    DeviceModelData: triggerNameValue.TriggerModelDataUuid,
    TriggerCondition: triggerNameValue.TriggerCondition,
    XValue: triggerNameValue.TriggerXValue,
    TriggerKeepTime: triggerNameValue.TriggerKeepTime.toString()
  });
  "&&" != triggerNameValue.TriggerCondition && "||" != triggerNameValue.TriggerCondition || state.form.setFieldsValue({
    YValue: triggerNameValue.TriggerYValue
  });
  triggerNameValue.TriggerType == 3 ? state.form.setFieldsValue({
    TriggerAlarmSwitch: true,
    TriggerLinkageSwitch: true,
    TriggerAlarmShowText: triggerNameValue.TriggerAlarmShowText,
    TriggerAlarmHideText: triggerNameValue.TriggerAlarmHideText,
    AlarmLevel: triggerNameValue.TriggerAlarmLevel.toString(),
    DeviceLinkModelData: triggerNameValue.TriggerLinkModelDataUuid,
    TriggerLinkageAlarmValue: triggerNameValue.TriggerLinkageAlarmValue,
    TriggerLinkageAlarmClearValue: triggerNameValue.TriggerLinkageAlarmClearValue
  }) : triggerNameValue.TriggerType == 1 ? state.form.setFieldsValue({
    TriggerAlarmSwitch: false,
    TriggerLinkageSwitch: true,
    DeviceLinkModelData: triggerNameValue.TriggerLinkModelDataUuid,
    TriggerLinkageAlarmValue: triggerNameValue.TriggerLinkageAlarmValue,
    TriggerLinkageAlarmClearValue: triggerNameValue.TriggerLinkageAlarmClearValue
  }) : triggerNameValue.TriggerType == 2 && state.form.setFieldsValue({
    TriggerAlarmSwitch: true,
    TriggerLinkageSwitch: false,
    TriggerAlarmShowText: triggerNameValue.TriggerAlarmShowText,
    TriggerAlarmHideText: triggerNameValue.TriggerAlarmHideText,
    AlarmLevel: triggerNameValue.TriggerAlarmLevel.toString()
  });
  state.ShowRegisterLoading = false;
}
function afterVisibleChange(rowValue) {
  rowValue || (state.edit = false);
}
function onClose() {
  state.visible = false;
}
function formatDate(fieldValue) {
  return dateUtils.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
onMounted(function () {
  state.getSupportDevice();
});
onActivated(function () {
  state._hasBeenActivated && state.getSupportDevice();
  state._hasBeenActivated = true;
});
(() => {
  state.dataSource = [];
  state.getModelList(0);
  state.GetTriggerList();
})();
defineExpose(state);</script>
<style src="@/styles/views/ops/ModelTrigger.css"></style>
