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
          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;type&quot;) || column.key === &quot;type&quot; || column.dataIndex === &quot;type&quot; || column.slotName === &quot;type&quot;">
            {{ typeLabel(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;auth&quot;) || column.key === &quot;auth&quot; || column.dataIndex === &quot;auth&quot; || column.slotName === &quot;auth&quot;">
              {{ authName(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                <a v-auth:role="'edit'" @click="openEdit(record)">
                  {{ $t('ethernetip.edit') }}</a>
                  <a-divider type="vertical">
                  </a-divider>
                  <a-popconfirm :title="$t('ethernetip.confirmPointDelete')" @confirm="remove(record.uuid)">
                    <a v-auth:role="'delete'">
                      {{ $t('ethernetip.delete') }}</a>
                    </a-popconfirm>
                            </template>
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
import { mergeRecords } from "@/utils/common/collection";
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { isSuccessCode } from "@/utils/response";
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
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const tableRows = ref(undefined);
const loading = ref(undefined);
const submitting = ref(undefined);
const visible = ref(undefined);
const editing = ref(undefined);
const alarmStatus = ref(undefined);
const recordStatus = ref(undefined);
const errors = ref(undefined);
const pagination = ref(undefined);
const types = ref(undefined);
const numericTypes = ref(undefined);
const typeLabels = ref(undefined);
const columns = computed(function () {
  return [{
    title: state.$t("ethernetip.name"),
    dataIndex: "name"
  }, {
    title: state.$t("ethernetip.tagName"),
    dataIndex: "tagName"
  }, {
    title: state.$t("ethernetip.dataType"),
    dataIndex: "type",
    scopedSlots: {
      customRender: "type"
    }
  }, {
    title: state.$t("ethernetip.auth"),
    dataIndex: "auth",
    scopedSlots: {
      customRender: "auth"
    }
  }, {
    title: state.$t("ethernetip.action"),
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
function typeLabel(fieldValue) {
  return state.typeLabels[fieldValue] || fieldValue;
}
function authName(fieldValue) {
  return state.$t(({
    ReadOnly: "ethernetip.readOnly",
    ReadWrite: "ethernetip.readWrite",
    WriteOnly: "ethernetip.writeOnly"
  } as Record<string, DynamicValue>)[fieldValue] || fieldValue);
}
function load() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.loading = true, prevValue.prev = 1, prevValue.next = 4, ethernetIpApi.getEthernetIPDataList({
            muid: state.$route.params.uid
          });
        case 4:
          if ((localValue = prevValue.sent).data && isSuccessCode(localValue.data.code) && Array.isArray(localValue.data.list)) {
            prevValue.next = 9;
            break;
          }
          return state.tableRows = [], message.error(localValue.data && localValue.data.msg ? localValue.data.msg : state.$t("ethernetip.loadFailed")), prevValue.abrupt("return");
        case 9:
          state.tableRows = localValue.data.list;
          prevValue.next = 16;
          break;
        case 12:
          prevValue.prev = 12;
          prevValue.t0 = prevValue.catch(1);
          state.tableRows = [];
          message.error(state.$t("ethernetip.loadFailed"));
        case 16:
          return prevValue.prev = 16, state.loading = false, prevValue.finish(16);
        case 19:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 12, 16, 19]]);
  }))();
}
function openNew() {
  state.open();
}
function openEdit(fieldValue) {
  state.open(fieldValue);
}
function open(alarmValue) {
  state.editing = Boolean(alarmValue);
  state.errors = {};
  state.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
  state.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
  var selectedValue = alarmValue || {};
  state.form = mergeRecords(mergeRecords(mergeRecords({}, entityRecord), selectedValue), {}, {
    name: String(selectedValue.name || ""),
    tagName: String(selectedValue.tagName || ""),
    type: String(selectedValue.type || entityRecord.type).toUpperCase(),
    auth: String(selectedValue.auth || entityRecord.auth),
    unit: String(selectedValue.unit || ""),
    conversionExpression: String(selectedValue.conversionExpression || ""),
    alarmLevel: state.integerOrDefault(selectedValue.alarmLevel, 0),
    AlarmMessage: String(selectedValue.AlarmMessage || ""),
    AlarmClearMessage: String(selectedValue.AlarmClearMessage || ""),
    RecordType: state.integerOrDefault(selectedValue.RecordType, 0),
    recordInterval: state.integerOrDefault(selectedValue.recordInterval, 0),
    RecordDataCharge: String(selectedValue.RecordDataCharge || ""),
    Description: String(selectedValue.Description || "")
  });
  state.visible = true;
}
function changeDataType(entryValue) {
  state.numericTypes.includes(entryValue) || (__setProperty(state.form, "conversionExpression", ""), __deleteProperty(state.errors, "conversionExpression"));
}
function close() {
  state.submitting || (state.visible = false);
}
function requiredNumber(trimValue) {
  return null == trimValue || "string" == typeof trimValue && "" === trimValue.trim() ? NaN : Number(trimValue);
}
function validatePoint(recordData) {
    var resultRecord: Record<string, DynamicValue> = {};
  if (recordData.name || (resultRecord.name = state.$t("ethernetip.required")), recordData.tagName || (resultRecord.tagName = state.$t("ethernetip.required")), ["name", "tagName", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].forEach(function (entryItem?: DynamicValue) {
    toArray(String(recordData[entryItem] || "")).length > 250 && (resultRecord[entryItem] = state.$t("fins.invalidPoint"));
  }), state.types.includes(recordData.type) || (resultRecord.type = state.$t("fins.invalidPoint")), ["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordData.auth) || (resultRecord.auth = state.$t("fins.invalidPoint")), "BIT" === recordData.type) {
    var matchValue = String(recordData.tagName || "").match(/\.(\d+)$/);
    (!matchValue || Number(matchValue[1]) > 31) && (resultRecord.tagName = state.$t("fins.invalidPoint"));
  }
  var normalizedText = String(recordData.conversionExpression || "").trim();
  if (normalizedText) {
    var matchValue2 = normalizedText.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
      endpointMap = matchValue2 ? Number(matchValue2[2]) : NaN;
    (!state.numericTypes.includes(recordData.type) || !matchValue2 || !Number.isFinite(endpointMap) || "/" === matchValue2[1] && endpointMap === 0 || "*" === matchValue2[1] && endpointMap === 0 && "ReadOnly" !== recordData.auth) && (resultRecord.conversionExpression = state.$t("fins.invalidConversion"));
  }
  if (state.alarmStatus && ((!Number.isInteger(recordData.alarmLevel) || recordData.alarmLevel < 0 || recordData.alarmLevel > 4) && (resultRecord.alarmLevel = state.$t("fins.invalidPoint")), String(recordData.AlarmMessage || "").trim() || (resultRecord.AlarmMessage = state.$t("ethernetip.required"))), state.recordStatus && ((!Number.isInteger(recordData.RecordType) || recordData.RecordType < 0 || recordData.RecordType > 3) && (resultRecord.RecordType = state.$t("fins.invalidPoint")), (!Number.isInteger(recordData.recordInterval) || recordData.recordInterval < 0 || recordData.RecordType === 1 && recordData.recordInterval < 1) && (resultRecord.recordInterval = state.$t("fins.invalidPoint")), [0, 3].includes(recordData.RecordType))) {
    var numericValue = Number(recordData.RecordDataCharge);
    ("" === String(recordData.RecordDataCharge).trim() || !Number.isFinite(numericValue) || numericValue < 0) && (resultRecord.RecordDataCharge = state.$t("fins.invalidPoint"));
  }
  return state.errors = resultRecord, Object.keys(resultRecord).length === 0;
}
function buildPayload() {
  var selectedValue = state.recordStatus ? state.requiredNumber(state.form.RecordType) : 0;
  return {
    name: String(state.form.name || "").trim(),
    tagName: String(state.form.tagName || "").trim(),
    muid: state.$route.params.uid,
    type: String(state.form.type || "").toUpperCase(),
    auth: state.form.auth,
    unit: String(state.form.unit || "").trim(),
    conversionExpression: state.numericTypes.includes(state.form.type) ? String(state.form.conversionExpression || "").trim() : "",
    alarm: state.alarmStatus ? 1 : 0,
    alarmLevel: state.alarmStatus ? state.requiredNumber(state.form.alarmLevel) : 0,
    AlarmMessage: state.alarmStatus ? String(state.form.AlarmMessage || "") : "",
    AlarmClearMessage: state.alarmStatus ? String(state.form.AlarmClearMessage || "") : "",
    record: state.recordStatus ? 1 : 0,
    RecordType: selectedValue,
    recordInterval: state.recordStatus && selectedValue === 1 ? state.requiredNumber(state.form.recordInterval) : 0,
    RecordDataCharge: state.recordStatus && [0, 3].includes(selectedValue) ? String(state.form.RecordDataCharge || "") : "",
    Description: String(state.form.Description || "")
  };
}
function save() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!state.submitting) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          if (fieldValue = state.buildPayload(), state.validatePoint(fieldValue)) {
            loopCursor.next = 6;
            break;
          }
          return message.error(state.$t("fins.invalidPoint")), loopCursor.abrupt("return");
        case 6:
          return state.submitting = true, loopCursor.prev = 7, fieldValue2 = state.editing ? ethernetIpApi.editEthernetIPData({
            muid: state.$route.params.uid,
            uuid: state.form.uuid,
            data: fieldValue
          }) : ethernetIpApi.addEthernetIPData(fieldValue), loopCursor.next = 11, fieldValue2;
        case 11:
          if (fieldValue3 = loopCursor.sent, fieldValue4 = state.editing ? 200 : 2002, fieldValue3.data && fieldValue3.data.code === fieldValue4) {
            loopCursor.next = 16;
            break;
          }
          return message.error(fieldValue3.data && fieldValue3.data.msg ? fieldValue3.data.msg : state.$t("ethernetip.saveFailed")), loopCursor.abrupt("return");
        case 16:
          return state.visible = false, message.success(state.$t("ethernetip.saveSuccess")), loopCursor.next = 20, state.load();
        case 20:
          loopCursor.next = 25;
          break;
        case 22:
          loopCursor.prev = 22;
          loopCursor.t0 = loopCursor.catch(7);
          message.error(state.$t("ethernetip.saveFailed"));
        case 25:
          return loopCursor.prev = 25, state.submitting = false, loopCursor.finish(25);
        case 28:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[7, 22, 25, 28]]);
  }))();
}
function remove(dataValue) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, ethernetIpApi.delEthernetIPData({
            uuid: dataValue
          });
        case 3:
          if ((fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code)) {
            loopCursor.next = 7;
            break;
          }
          return message.error(fieldValue.data && fieldValue.data.msg ? fieldValue.data.msg : state.$t("ethernetip.deleteFailed")), loopCursor.abrupt("return");
        case 7:
          return message.success(state.$t("ethernetip.deleteSuccess")), loopCursor.next = 10, state.load();
        case 10:
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(0);
          message.error(state.$t("ethernetip.deleteFailed"));
        case 15:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 12]]);
  }))();
}
function back() {
  state.$router.push("/DeviceModel/EthernetIPModel");
}
function alarmCharge(optionValue) {
  state.alarmStatus = Number(optionValue) === 1 ? 1 : 0;
  __deleteProperty(state.errors, "alarmLevel");
  __deleteProperty(state.errors, "AlarmMessage");
}
function recordCharge(inputValue) {
  state.recordStatus = Number(inputValue) === 1 ? 1 : 0;
  __deleteProperty(state.errors, "RecordType");
  __deleteProperty(state.errors, "recordInterval");
  __deleteProperty(state.errors, "RecordDataCharge");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
  state.load();
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/EthernetIpModelData.css"></style>
