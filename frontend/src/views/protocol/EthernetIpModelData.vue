<template>

<a-card class="view-ethernet-ip-model-data" :title="$t('ethernetip.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="openNew">
      {{ $t('ethernetip.addPoint') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('ethernetip.refresh') }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t('ethernetip.back') }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="pagination">
          <template #type="slotScope">
            {{ typeLabel(slotScope) }}</template>
            <template #auth="slotScope">
              {{ authName(slotScope) }}</template>
              <template #action="slotScope, slotData">
                <a v-auth:role="'edit'" @click="openEdit(slotData)">
                  {{ $t('ethernetip.edit') }}</a>
                  <a-divider type="vertical">
                  </a-divider>
                  <a-popconfirm :title="$t('ethernetip.confirmPointDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                    <a>
                      {{ $t('ethernetip.delete') }}</a>
                    </a-popconfirm>
                  </template>
                </a-table>
                <a-drawer :open="visible" :title="editing?$t('ethernetip.editPoint'):$t('ethernetip.addPoint')" :width="720" root-class-name="drawer-body-bottom-80" @close="close">
                  <a-form layout="vertical">
                    <a-row :gutter="16">
                      <a-col :span="12">
                        <a-form-item :label="$t('ethernetip.name')" :validate-status="errors.name?'error':''" :help="errors.name">
                          <a-input :maxlength="250" v-model:value="form.name">
                          </a-input>
                        </a-form-item>
                      </a-col>
                      <a-col :span="12">
                        <a-form-item :label="$t('ethernetip.tagName')" :validate-status="errors.tagName?'error':''" :help="errors.tagName">
                          <a-input :maxlength="250" :placeholder="'BIT'===form.type?'Program:Main.Status.3':'ControllerTag'" v-model:value="form.tagName">
                          </a-input>
                        </a-form-item>
                      </a-col>
                    </a-row>
                    <a-row :gutter="16">
                      <a-col :span="12">
                        <a-form-item :label="$t('ethernetip.dataType')" :validate-status="errors.type?'error':''" :help="errors.type">
                          <a-select v-model:value="form.type" @change="changeDataType">
                            <template :key="item" v-for="item in types">
                              <a-select-option :value="item" >
                                {{ typeLabel(item) }}</a-select-option>
                              </template>
                            </a-select>
                          </a-form-item>
                        </a-col>
                        <a-col :span="12">
                          <a-form-item :label="$t('ethernetip.auth')" :validate-status="errors.auth?'error':''" :help="errors.auth">
                            <a-select v-model:value="form.auth">
                              <a-select-option value="ReadOnly">
                                {{ $t('ethernetip.readOnly') }}</a-select-option>
                                <a-select-option value="ReadWrite">
                                  {{ $t('ethernetip.readWrite') }}</a-select-option>
                                  <a-select-option value="WriteOnly">
                                    {{ $t('ethernetip.writeOnly') }}</a-select-option>
                                  </a-select>
                                </a-form-item>
                              </a-col>
                            </a-row>
                            <a-row :gutter="16">
                              <a-col :span="12">
                                <a-form-item :label="$t('ethernetip.unit')" :validate-status="errors.unit?'error':''" :help="errors.unit">
                                  <a-input :maxlength="250" v-model:value="form.unit">
                                  </a-input>
                                </a-form-item>
                              </a-col>
                              <template v-if="numericTypes.includes(form.type)">
                                <a-col :span="12">
                                  <a-form-item :label="$t('fins.conversion')" :validate-status="errors.conversionExpression?'error':''" :help="errors.conversionExpression">
                                    <a-input :maxlength="250" :placeholder="$t('fins.conversionPlaceholder')" v-model:value="form.conversionExpression">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                              </template>
                            </a-row>
                            <a-row :gutter="16">
                              <a-col :span="12">
                                <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                  <a-select v-model:value="alarmStatus" @change="alarmCharge">
                                    <a-select-option :value="1">
                                      {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                      <a-select-option :value="0">
                                        {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                  <a-col :span="12">
                                    <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                      <a-select v-model:value="recordStatus" @change="recordCharge">
                                        <a-select-option :value="1">
                                          {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                          <a-select-option :value="0">
                                            {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                          </a-select>
                                        </a-form-item>
                                      </a-col>
                                    </a-row>
                                    <template v-if="alarmStatus">
                                      <a-row :gutter="16">
                                        <a-col :span="12">
                                          <a-form-item :label="$t('dataModel.AlarmLevel')" :validate-status="errors.alarmLevel?'error':''" :help="errors.alarmLevel">
                                            <a-select v-model:value="form.alarmLevel">
                                              <a-select-option :value="0">
                                                {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                <a-select-option :value="1">
                                                  {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                  <a-select-option :value="2">
                                                    {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                    <a-select-option :value="3">
                                                      {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                      <a-select-option :value="4">
                                                        {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                      </a-select>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="12">
                                                    <a-form-item :label="$t('dataModel.editData.AlarmMessage')" :validate-status="errors.AlarmMessage?'error':''" :help="errors.AlarmMessage">
                                                      <a-input :maxlength="250" v-model:value="form.AlarmMessage">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="12">
                                                    <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')" :validate-status="errors.AlarmClearMessage?'error':''" :help="errors.AlarmClearMessage">
                                                      <a-input :maxlength="250" v-model:value="form.AlarmClearMessage">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="recordStatus">
                                                <a-row :gutter="16">
                                                  <a-col :span="12">
                                                    <a-form-item :label="$t('dataModel.dataRecordType')" :validate-status="errors.RecordType?'error':''" :help="errors.RecordType">
                                                      <a-select v-model:value="form.RecordType">
                                                        <a-select-option :value="1">
                                                          {{ $t('dataModel.dataRecordTimely') }}</a-select-option>
                                                          <a-select-option :value="0">
                                                            {{ $t('dataModel.dataRecordCharge') }}</a-select-option>
                                                            <a-select-option :value="2">
                                                              {{ $t('dataModel.dataRecordNow') }}</a-select-option>
                                                              <a-select-option :value="3">
                                                                {{ $t('dataModel.dataRecordChangeRate') }}</a-select-option>
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <template v-if="0===form.RecordType||3===form.RecordType">
                                                            <a-col :span="12">
                                                              <a-form-item :label="0===form.RecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')" :validate-status="errors.RecordDataCharge?'error':''" :help="errors.RecordDataCharge">
                                                                <a-input :maxlength="250" v-model:value="form.RecordDataCharge">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="1===form.RecordType">
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('dataModel.editData.dataRecordTime')" :validate-status="errors.recordInterval?'error':''" :help="errors.recordInterval">
                                                                <a-input-number class="full-width" :min="1" v-model:value="form.recordInterval">
                                                                </a-input-number>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                        </a-row>
                                                      </template>
                                                      <a-form-item :label="$t('ethernetip.description')" :validate-status="errors.Description?'error':''" :help="errors.Description">
                                                        <a-textarea :rows="3" :maxlength="250" v-model:value="form.Description">
                                                        </a-textarea>
                                                      </a-form-item>
                                                    </a-form>
                                                    <div class="drawer-footer">
                                                      <a-button class="footer-action" type="primary" :loading="submitting" @click="save">
                                                        {{ $t('ethernetip.save') }}</a-button>
                                                        <a-button :disabled="submitting" @click="close">
                                                          {{ $t('ethernetip.cancel') }}</a-button>
                                                        </div>
                                                      </a-drawer>
                                                    </a-card>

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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
defineOptions({ name: "EthernetIPModelData" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var entityRecord: Record<string, DynamicValue> = {
  name: "",
  tagName: "",
  type: "DINT",
  auth: "ReadOnly",
  unit: "",
  conversionExpression: "",
  alarmLevel: 0,
  AlarmMessage: "",
  AlarmClearMessage: "",
  RecordType: 0,
  recordInterval: 0,
  RecordDataCharge: "",
  Description: ""
};
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const tableRows = __ref(undefined);
const loading = __ref(undefined);
const submitting = __ref(undefined);
const visible = __ref(undefined);
const editing = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const errors = __ref(undefined);
const pagination = __ref(undefined);
const types = __ref(undefined);
const numericTypes = __ref(undefined);
const typeLabels = __ref(undefined);
const columns = __computed(function () {
  return [{
    title: __state.$t("ethernetip.name"),
    dataIndex: "name"
  }, {
    title: __state.$t("ethernetip.tagName"),
    dataIndex: "tagName"
  }, {
    title: __state.$t("ethernetip.dataType"),
    dataIndex: "type",
    scopedSlots: {
      customRender: "type"
    }
  }, {
    title: __state.$t("ethernetip.auth"),
    dataIndex: "auth",
    scopedSlots: {
      customRender: "auth"
    }
  }, {
    title: __state.$t("ethernetip.action"),
    key: "action",
    width: 130,
    scopedSlots: {
      customRender: "action"
    }
  }];
});
function integerOrDefault(trimValue, itemValue) {
  if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return itemValue;
  var numericValue = Number(trimValue);
  return Number.isInteger(numericValue) ? numericValue : itemValue;
}
function typeLabel(fieldValueSecondary) {
  return __state.typeLabels[fieldValueSecondary] || fieldValueSecondary;
}
function authName(currentFieldValue) {
  return __state.$t(({
    ReadOnly: "ethernetip.readOnly",
    ReadWrite: "ethernetip.readWrite",
    WriteOnly: "ethernetip.writeOnly"
  } as Record<string, DynamicValue>)[currentFieldValue] || currentFieldValue);
}
function load() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, ethernetIpApi.getEthernetIPDataList({
            muid: componentInstance.$route.params.uid
          });
        case 4:
          if ((localValue = prevValue.sent).data && localValue.data.code === 0 && Array.isArray(localValue.data.list)) {
            prevValue.next = 9;
            break;
          }
          return componentInstance.tableRows = [], __message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("ethernetip.loadFailed")), prevValue.abrupt("return");
        case 9:
          componentInstance.tableRows = localValue.data.list;
          prevValue.next = 16;
          break;
        case 12:
          prevValue.prev = 12;
          prevValue.t0 = prevValue.catch(1);
          componentInstance.tableRows = [];
          __message.error(componentInstance.$t("ethernetip.loadFailed"));
        case 16:
          return prevValue.prev = 16, componentInstance.loading = false, prevValue.finish(16);
        case 19:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 12, 16, 19]]);
  }))();
}
function openNew() {
  __state.open();
}
function openEdit(fieldValue) {
  __state.open(fieldValue);
}
function open(alarmValue) {
  __state.editing = Boolean(alarmValue);
  __state.errors = {};
  __state.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
  __state.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
  var selectedValue = alarmValue || {};
  __state.form = mergeRecords(mergeRecords(mergeRecords({}, entityRecord), selectedValue), {}, {
    name: String(selectedValue.name || ""),
    tagName: String(selectedValue.tagName || ""),
    type: String(selectedValue.type || entityRecord.type).toUpperCase(),
    auth: String(selectedValue.auth || entityRecord.auth),
    unit: String(selectedValue.unit || ""),
    conversionExpression: String(selectedValue.conversionExpression || ""),
    alarmLevel: __state.integerOrDefault(selectedValue.alarmLevel, 0),
    AlarmMessage: String(selectedValue.AlarmMessage || ""),
    AlarmClearMessage: String(selectedValue.AlarmClearMessage || ""),
    RecordType: __state.integerOrDefault(selectedValue.RecordType, 0),
    recordInterval: __state.integerOrDefault(selectedValue.recordInterval, 0),
    RecordDataCharge: String(selectedValue.RecordDataCharge || ""),
    Description: String(selectedValue.Description || "")
  });
  __state.visible = true;
}
function changeDataType(entryValue) {
  __state.numericTypes.includes(entryValue) || (__setProperty(__state.form, "conversionExpression", ""), __deleteProperty(__state.errors, "conversionExpression"));
}
function close() {
  __state.submitting || (__state.visible = false);
}
function requiredNumber(trimValueSecondary) {
  return null == trimValueSecondary || "string" == typeof trimValueSecondary && "" === trimValueSecondary.trim() ? NaN : Number(trimValueSecondary);
}
function validatePoint(recordData) {
  var componentInstanceSecondary = __state,
    resultRecord: Record<string, DynamicValue> = {};
  if (recordData.name || (resultRecord.name = __state.$t("ethernetip.required")), recordData.tagName || (resultRecord.tagName = __state.$t("ethernetip.required")), ["name", "tagName", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].forEach(function (entryItem?: DynamicValue) {
    toArray(String(recordData[entryItem] || "")).length > 250 && (resultRecord[entryItem] = componentInstanceSecondary.$t("fins.invalidPoint"));
  }), __state.types.includes(recordData.type) || (resultRecord.type = __state.$t("fins.invalidPoint")), ["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordData.auth) || (resultRecord.auth = __state.$t("fins.invalidPoint")), "BIT" === recordData.type) {
    var matchValue = String(recordData.tagName || "").match(/\.(\d+)$/);
    (!matchValue || Number(matchValue[1]) > 31) && (resultRecord.tagName = __state.$t("fins.invalidPoint"));
  }
  var normalizedText = String(recordData.conversionExpression || "").trim();
  if (normalizedText) {
    var matchValueSecondary = normalizedText.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
      selectedValueSecondary = matchValueSecondary ? Number(matchValueSecondary[2]) : NaN;
    (!__state.numericTypes.includes(recordData.type) || !matchValueSecondary || !Number.isFinite(selectedValueSecondary) || "/" === matchValueSecondary[1] && selectedValueSecondary === 0 || "*" === matchValueSecondary[1] && selectedValueSecondary === 0 && "ReadOnly" !== recordData.auth) && (resultRecord.conversionExpression = __state.$t("fins.invalidConversion"));
  }
  if (__state.alarmStatus && ((!Number.isInteger(recordData.alarmLevel) || recordData.alarmLevel < 0 || recordData.alarmLevel > 4) && (resultRecord.alarmLevel = __state.$t("fins.invalidPoint")), String(recordData.AlarmMessage || "").trim() || (resultRecord.AlarmMessage = __state.$t("ethernetip.required"))), __state.recordStatus && ((!Number.isInteger(recordData.RecordType) || recordData.RecordType < 0 || recordData.RecordType > 3) && (resultRecord.RecordType = __state.$t("fins.invalidPoint")), (!Number.isInteger(recordData.recordInterval) || recordData.recordInterval < 0 || recordData.RecordType === 1 && recordData.recordInterval < 1) && (resultRecord.recordInterval = __state.$t("fins.invalidPoint")), [0, 3].includes(recordData.RecordType))) {
    var numericValueSecondary = Number(recordData.RecordDataCharge);
    ("" === String(recordData.RecordDataCharge).trim() || !Number.isFinite(numericValueSecondary) || numericValueSecondary < 0) && (resultRecord.RecordDataCharge = __state.$t("fins.invalidPoint"));
  }
  return __state.errors = resultRecord, Object.keys(resultRecord).length === 0;
}
function buildPayload() {
  var selectedValueTertiary = __state.recordStatus ? __state.requiredNumber(__state.form.RecordType) : 0;
  return {
    name: String(__state.form.name || "").trim(),
    tagName: String(__state.form.tagName || "").trim(),
    muid: __state.$route.params.uid,
    type: String(__state.form.type || "").toUpperCase(),
    auth: __state.form.auth,
    unit: String(__state.form.unit || "").trim(),
    conversionExpression: __state.numericTypes.includes(__state.form.type) ? String(__state.form.conversionExpression || "").trim() : "",
    alarm: __state.alarmStatus ? 1 : 0,
    alarmLevel: __state.alarmStatus ? __state.requiredNumber(__state.form.alarmLevel) : 0,
    AlarmMessage: __state.alarmStatus ? String(__state.form.AlarmMessage || "") : "",
    AlarmClearMessage: __state.alarmStatus ? String(__state.form.AlarmClearMessage || "") : "",
    record: __state.recordStatus ? 1 : 0,
    RecordType: selectedValueTertiary,
    recordInterval: __state.recordStatus && selectedValueTertiary === 1 ? __state.requiredNumber(__state.form.recordInterval) : 0,
    RecordDataCharge: __state.recordStatus && [0, 3].includes(selectedValueTertiary) ? String(__state.form.RecordDataCharge || "") : "",
    Description: String(__state.form.Description || "")
  };
}
function save() {
  var componentInstanceTertiary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
    var currentFieldValueSecondary: DynamicValue, currentFieldValueTertiary: DynamicValue, currentFieldValueQuaternary: DynamicValue, currentFieldValueQuinary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!componentInstanceTertiary.submitting) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          if (currentFieldValueSecondary = componentInstanceTertiary.buildPayload(), componentInstanceTertiary.validatePoint(currentFieldValueSecondary)) {
            loopCursor.next = 6;
            break;
          }
          return __message.error(componentInstanceTertiary.$t("fins.invalidPoint")), loopCursor.abrupt("return");
        case 6:
          return componentInstanceTertiary.submitting = true, loopCursor.prev = 7, currentFieldValueTertiary = componentInstanceTertiary.editing ? ethernetIpApi.editEthernetIPData({
            muid: componentInstanceTertiary.$route.params.uid,
            uuid: componentInstanceTertiary.form.uuid,
            data: currentFieldValueSecondary
          }) : ethernetIpApi.addEthernetIPData(currentFieldValueSecondary), loopCursor.next = 11, currentFieldValueTertiary;
        case 11:
          if (currentFieldValueQuaternary = loopCursor.sent, currentFieldValueQuinary = componentInstanceTertiary.editing ? 200 : 2002, currentFieldValueQuaternary.data && currentFieldValueQuaternary.data.code === currentFieldValueQuinary) {
            loopCursor.next = 16;
            break;
          }
          return __message.error(currentFieldValueQuaternary.data && currentFieldValueQuaternary.data.msg ? currentFieldValueQuaternary.data.msg : componentInstanceTertiary.$t("ethernetip.saveFailed")), loopCursor.abrupt("return");
        case 16:
          return componentInstanceTertiary.visible = false, __message.success(componentInstanceTertiary.$t("ethernetip.saveSuccess")), loopCursor.next = 20, componentInstanceTertiary.load();
        case 20:
          loopCursor.next = 25;
          break;
        case 22:
          loopCursor.prev = 22;
          loopCursor.t0 = loopCursor.catch(7);
          __message.error(componentInstanceTertiary.$t("ethernetip.saveFailed"));
        case 25:
          return loopCursor.prev = 25, componentInstanceTertiary.submitting = false, loopCursor.finish(25);
        case 28:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueSecondary, null, [[7, 22, 25, 28]]);
  }))();
}
function remove(dataValue) {
  var componentInstanceQuaternary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
    var currentFieldValueSenary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          return loopCursorSecondary.prev = 0, loopCursorSecondary.next = 3, ethernetIpApi.delEthernetIPData({
            uuid: dataValue
          });
        case 3:
          if ((currentFieldValueSenary = loopCursorSecondary.sent).data && currentFieldValueSenary.data.code === 200) {
            loopCursorSecondary.next = 7;
            break;
          }
          return __message.error(currentFieldValueSenary.data && currentFieldValueSenary.data.msg ? currentFieldValueSenary.data.msg : componentInstanceQuaternary.$t("ethernetip.deleteFailed")), loopCursorSecondary.abrupt("return");
        case 7:
          return __message.success(componentInstanceQuaternary.$t("ethernetip.deleteSuccess")), loopCursorSecondary.next = 10, componentInstanceQuaternary.load();
        case 10:
          loopCursorSecondary.next = 15;
          break;
        case 12:
          loopCursorSecondary.prev = 12;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(0);
          __message.error(componentInstanceQuaternary.$t("ethernetip.deleteFailed"));
        case 15:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[0, 12]]);
  }))();
}
function back() {
  __state.$router.push("/DeviceModel/EthernetIPModel");
}
function alarmCharge(optionValue) {
  __state.alarmStatus = Number(optionValue) === 1 ? 1 : 0;
  __deleteProperty(__state.errors, "alarmLevel");
  __deleteProperty(__state.errors, "AlarmMessage");
}
function recordCharge(inputValue) {
  __state.recordStatus = Number(inputValue) === 1 ? 1 : 0;
  __deleteProperty(__state.errors, "RecordType");
  __deleteProperty(__state.errors, "recordInterval");
  __deleteProperty(__state.errors, "RecordDataCharge");
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get tableRows() {return tableRows.value;},
  set tableRows(v: DynamicValue) {tableRows.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get submitting() {return submitting.value;},
  set submitting(v: DynamicValue) {submitting.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get editing() {return editing.value;},
  set editing(v: DynamicValue) {editing.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get errors() {return errors.value;},
  set errors(v: DynamicValue) {errors.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get types() {return types.value;},
  set types(v: DynamicValue) {types.value = v;},
  get numericTypes() {return numericTypes.value;},
  set numericTypes(v: DynamicValue) {numericTypes.value = v;},
  get typeLabels() {return typeLabels.value;},
  set typeLabels(v: DynamicValue) {typeLabels.value = v;},
  get form() {return form;},
  get columns() {return columns.value;},
  integerOrDefault: integerOrDefault,
  typeLabel: typeLabel,
  authName: authName,
  load: load,
  openNew: openNew,
  openEdit: openEdit,
  open: open,
  changeDataType: changeDataType,
  close: close,
  requiredNumber: requiredNumber,
  validatePoint: validatePoint,
  buildPayload: buildPayload,
  save: save,
  remove: remove,
  back: back,
  alarmCharge: alarmCharge,
  recordCharge: recordCharge
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
tableRows.value = [];
loading.value = false;
submitting.value = false;
visible.value = false;
editing.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
errors.value = {};
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
types.value = ["BOOL", "BIT", "INT8", "UINT8", "INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "STRING", "WORD", "DWORD", "LWORD", "SINT", "INT", "DINT", "LINT", "USINT", "UINT", "UDINT", "ULINT", "REAL", "LREAL", "BYTE"];
numericTypes.value = ["INT8", "UINT8", "INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "SINT", "INT", "DINT", "LINT", "USINT", "UINT", "UDINT", "ULINT", "REAL", "LREAL", "BYTE", "WORD", "DWORD", "LWORD"];
typeLabels.value = {
  INT8: "INT8 (SINT)",
  UINT8: "UINT8 (USINT)",
  INT16: "INT16 (INT)",
  UINT16: "UINT16 (UINT)",
  INT32: "INT32 (DINT)",
  UINT32: "UINT32 (UDINT)",
  INT64: "INT64 (LINT)",
  UINT64: "UINT64 (ULINT)",
  FLOAT: "FLOAT (REAL)",
  DOUBLE: "DOUBLE (LREAL)",
  BIT: "BIT (Tag.Bit)"
};
(() => {
  __state.load();
})();
defineExpose(__state);</script>
<style src="@/styles/views/protocol/EthernetIpModelData.css"></style>
