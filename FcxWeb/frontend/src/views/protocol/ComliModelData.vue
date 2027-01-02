<template>

<a-card class="view-comli-model-data" :title="$t('comli.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="open()">
      {{ $t('comli.addPoint') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('comli.refresh') }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t('comli.back') }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;address&quot;) || column.key === &quot;address&quot; || column.dataIndex === &quot;address&quot; || column.slotName === &quot;address&quot;">
            {{ addressText(record) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;auth&quot;) || column.key === &quot;auth&quot; || column.dataIndex === &quot;auth&quot; || column.slotName === &quot;auth&quot;">
              {{ authText(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                <a v-auth:role="'edit'" @click="open(record)">
                  {{ $t('comli.edit') }}</a>
                  <a-divider type="vertical">
                  </a-divider>
                  <a-popconfirm :title="$t('comli.confirmPointDelete')" @confirm="remove(record.uuid)">
                    <a v-auth:role="'delete'">
                      {{ $t('comli.delete') }}</a>
                    </a-popconfirm>
                            </template>
          </template>
            
              
                </a-table>
                <a-drawer :open="visible" :title="editing?$t('comli.editPoint'):$t('comli.addPoint')" :width="drawerWidth" root-class-name="drawer-body-bottom-72" @close="close">
                  <a-form layout="vertical">
                    <a-row :gutter="16">
                      <a-col :xs="24" :sm="12">
                        <a-form-item :label="$t('comli.name')">
                          <a-input :maxlength="250" v-model:value="form.name">
                          </a-input>
                        </a-form-item>
                      </a-col>
                      <a-col :xs="24" :sm="12">
                        <a-form-item :label="$t('comli.station')">
                          <a-input-number class="full" :min="1" :max="247" v-model:value="form.station">
                          </a-input-number>
                        </a-form-item>
                      </a-col>
                    </a-row>
                    <a-row :gutter="16">
                      <a-col :xs="24" :sm="12">
                        <a-form-item :label="$t('comli.area')">
                          <a-select v-model:value="form.area" @change="areaChanged">
                            <a-select-option :value="0">
                              {{ $t('comli.area0') }}</a-select-option>
                              <a-select-option :value="1">
                                {{ $t('comli.area1') }}</a-select-option>
                              </a-select>
                            </a-form-item>
                          </a-col>
                          <a-col :xs="24" :sm="12">
                            <a-form-item :label="$t('comli.address')">
                              <a-input-number class="full" :min="0" :max="0===form.area?16383:3071" v-model:value="form.address">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                        </a-row>
                        <a-row :gutter="16">
                          <a-col :xs="24" :sm="12">
                            <a-form-item :label="$t('comli.dataType')">
                              <a-select v-model:value="form.type" @change="typeChanged">
                                <template :key="item" v-for="item in availableTypes">
                                  <a-select-option :value="item" >
                                    {{ item }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                            </a-col>
                            <template v-if="1===form.area&amp;&amp;'BIT'===form.type">
                              <a-col :xs="24" :sm="12">
                                <a-form-item :label="$t('comli.bit')">
                                  <a-input-number class="full" :min="0" :max="15" v-model:value="form.bit">
                                  </a-input-number>
                                </a-form-item>
                              </a-col>
                            </template>
                            <template v-else>
                              <template v-if="numericType">
                                <a-col :xs="24" :sm="12">
                                  <a-form-item :label="$t('comli.endian')">
                                    <a-select v-model:value="form.endian">
                                      <template :key="item" v-for="item in endianOptions">
                                        <a-select-option :value="item" >
                                          #{{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </template>
                              </template>
                            </a-row>
                            <template v-if="'STRING'===form.type">
                              <a-row :gutter="16">
                                <a-col :xs="24" :sm="12">
                                  <a-form-item :label="$t('comli.stringLength')">
                                    <a-input-number class="full" :min="1" :max="250" v-model:value="form.stringLength">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                                <a-col :xs="24" :sm="12">
                                  <a-form-item :label="$t('comli.stringMode')">
                                    <a-select v-model:value="form.stringMode">
                                      <template :key="item" v-for="item in ['H','L','D','E']">
                                        <a-select-option :value="item" >
                                          {{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <a-row :gutter="16">
                                <a-col :xs="24" :sm="12">
                                  <a-form-item :label="$t('comli.auth')">
                                    <a-select :disabled="1===form.area&amp;&amp;'BIT'===form.type" v-model:value="form.auth">
                                      <a-select-option value="ReadOnly">
                                        {{ $t('comli.readOnly') }}</a-select-option>
                                        <a-select-option value="ReadWrite">
                                          {{ $t('comli.readWrite') }}</a-select-option>
                                          <a-select-option value="WriteOnly">
                                            {{ $t('comli.writeOnly') }}</a-select-option>
                                          </a-select>
                                        </a-form-item>
                                      </a-col>
                                      <a-col :xs="24" :sm="12">
                                        <a-form-item :label="$t('comli.unit')">
                                          <a-input :maxlength="250" v-model:value="form.unit">
                                          </a-input>
                                        </a-form-item>
                                      </a-col>
                                    </a-row>
                                    <template v-if="numericType">
                                      <a-row :gutter="16">
                                        <a-col :span="24">
                                          <a-form-item :label="$t('fins.conversion')">
                                            <a-input :maxlength="250" :placeholder="$t('fins.conversionPlaceholder')" v-model:value="form.conversionExpression">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                    </template>
                                    <a-row :gutter="16">
                                      <a-col :xs="24" :sm="12">
                                        <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                          <a-select v-model:value="alarmStatus">
                                            <a-select-option :value="1">
                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                              <a-select-option :value="0">
                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                              </a-select>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :xs="24" :sm="12">
                                            <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                              <a-select v-model:value="recordStatus">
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
                                                <a-col :xs="24" :sm="12">
                                                  <a-form-item :label="$t('dataModel.AlarmLevel')">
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
                                                          <a-col :xs="24" :sm="12">
                                                            <a-form-item :label="$t('dataModel.editData.AlarmMessage')">
                                                              <a-input :maxlength="250" v-model:value="form.AlarmMessage">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="24">
                                                            <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')">
                                                              <a-input :maxlength="250" v-model:value="form.AlarmClearMessage">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                        </a-row>
                                                      </template>
                                                      <template v-if="recordStatus">
                                                        <a-row :gutter="16">
                                                          <a-col :xs="24" :sm="12">
                                                            <a-form-item :label="$t('dataModel.dataRecordType')">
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
                                                                    <a-col :xs="24" :sm="12">
                                                                      <a-form-item :label="0===form.RecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                        <a-input :maxlength="250" v-model:value="form.RecordDataCharge">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                  <template v-if="1===form.RecordType">
                                                                    <a-col :xs="24" :sm="12">
                                                                      <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                        <a-input-number class="full" :min="1" v-model:value="form.recordInterval">
                                                                        </a-input-number>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                </a-row>
                                                              </template>
                                                              <a-form-item :label="$t('comli.description')">
                                                                <a-textarea :rows="3" :maxlength="250" v-model:value="form.Description">
                                                                </a-textarea>
                                                              </a-form-item>
                                                            </a-form>
                                                            <div class="footer">
                                                              <a-button class="save" type="primary" icon="save" :loading="submitting" @click="save">
                                                                {{ $t('comli.save') }}</a-button>
                                                                <a-button @click="close">
                                                                  {{ $t('comli.cancel') }}</a-button>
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
import * as comliApi from "@/api/services/ComliApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "COMLIModelData" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var entityRecord: Record<string, DynamicValue> = {
  name: "",
  station: 1,
  area: 0,
  address: 0,
  bit: 0,
  type: "BIT",
  endian: "",
  stringLength: 16,
  stringMode: "L",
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
const drawerWidth = ref(undefined);
const availableTypes = computed(function () {
  return state.form.area === 0 ? ["BIT"] : ["INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "BIT", "STRING"];
});
const numericType = computed(function () {
  return !["BIT", "STRING"].includes(state.form.type);
});
const endianOptions = computed(function () {
  return ["INT32", "UINT32", "FLOAT"].includes(state.form.type) ? ["LL", "LB", "BB", "BL"] : ["L", "B"];
});
const columns = computed(function () {
  return [{
    title: state.$t("comli.name"),
    dataIndex: "name"
  }, {
    title: state.$t("comli.address"),
    key: "address",
    scopedSlots: {
      customRender: "address"
    }
  }, {
    title: state.$t("comli.dataType"),
    dataIndex: "type"
  }, {
    title: state.$t("comli.auth"),
    dataIndex: "auth",
    scopedSlots: {
      customRender: "auth"
    }
  }, {
    title: state.$t("comli.action"),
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
function requiredNumber(trimValue) {
  return null == trimValue || "string" == typeof trimValue && "" === trimValue.trim() ? NaN : Number(trimValue);
}
function resize() {
  state.drawerWidth = Math.min(720, Math.max(320, window.innerWidth));
}
function load() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.loading = true, prevValue.prev = 1, prevValue.next = 4, comliApi.getCOMLIDataList({
            muid: state.$route.params.uid
          });
        case 4:
          localValue = prevValue.sent;
          state.tableRows = localValue.data && isSuccessCode(localValue.data.code) && Array.isArray(localValue.data.list) ? localValue.data.list : [];
          localValue.data && isSuccessCode(localValue.data.code) || message.error(localValue.data && localValue.data.msg || state.$t("comli.loadFailed"));
          prevValue.next = 13;
          break;
        case 9:
          prevValue.prev = 9;
          prevValue.t0 = prevValue.catch(1);
          state.tableRows = [];
          message.error(state.$t("comli.loadFailed"));
        case 13:
          return prevValue.prev = 13, state.loading = false, prevValue.finish(13);
        case 16:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 9, 13, 16]]);
  }))();
}
function open(alarmValue) {
  var selectedValue = alarmValue || {};
  state.editing = Boolean(alarmValue);
  state.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
  state.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
  state.form = mergeRecords(mergeRecords(mergeRecords({}, entityRecord), selectedValue), {}, {
    station: state.integerOrDefault(selectedValue.station, entityRecord.station),
    area: state.integerOrDefault(selectedValue.area, entityRecord.area),
    address: state.integerOrDefault(selectedValue.address, entityRecord.address),
    bit: state.integerOrDefault(selectedValue.bit, entityRecord.bit),
    type: String(selectedValue.type || entityRecord.type).toUpperCase(),
    endian: String(selectedValue.endian || ""),
    stringLength: state.integerOrDefault(selectedValue.stringLength, entityRecord.stringLength),
    stringMode: String(selectedValue.stringMode || entityRecord.stringMode).toUpperCase(),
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
  state.form.area === 0 && (state.form.type = "BIT");
  state.form.area === 1 && "BIT" === state.form.type && (state.form.auth = "ReadOnly");
  state.visible = true;
}
function close() {
  state.submitting || (state.visible = false);
}
function back() {
  state.$router.push("/DeviceModel/COMLIModel");
}
function areaChanged(fieldValue) {
  fieldValue === 0 ? (state.form.type = "BIT", state.form.bit = 0, state.form.endian = "", state.form.conversionExpression = "") : state.availableTypes.includes(state.form.type) ? "BIT" === state.form.type && (state.form.auth = "ReadOnly") : (state.form.type = "INT16", state.form.endian = "L");
}
function typeChanged(fieldValue) {
  "BIT" === fieldValue ? (state.form.endian = "", state.form.conversionExpression = "", state.form.area === 1 && (state.form.auth = "ReadOnly")) : "STRING" === fieldValue ? (state.form.endian = "", state.form.conversionExpression = "", state.form.stringMode = state.form.stringMode || "L") : state.form.endian = ["INT32", "UINT32", "FLOAT"].includes(fieldValue) ? "LL" : "L";
}
function authText(fieldValue) {
  return state.$t(({
    ReadOnly: "comli.readOnly",
    ReadWrite: "comli.readWrite",
    WriteOnly: "comli.writeOnly"
  } as Record<string, DynamicValue>)[fieldValue] || fieldValue);
}
function addressText(recordData) {
  var derivedList = "".concat(recordData.station, "!").concat(recordData.area, ".").concat(recordData.address);
  return recordData.area === 1 && "BIT" === recordData.type && (derivedList += ".".concat(recordData.bit)), recordData.endian && (derivedList += "#".concat(recordData.endian)), "STRING" === recordData.type && (derivedList += ".".concat(recordData.stringLength).concat(recordData.stringMode)), derivedList;
}
function payload() {
  var endpointMap = state.recordStatus ? state.requiredNumber(state.form.RecordType) : 0;
  return {
    name: String(state.form.name || "").trim(),
    station: Number(state.form.station),
    area: Number(state.form.area),
    address: Number(state.form.address),
    bit: Number(state.form.bit || 0),
    type: state.form.type,
    endian: state.numericType ? state.form.endian : "",
    stringLength: "STRING" === state.form.type ? Number(state.form.stringLength) : 0,
    stringMode: "STRING" === state.form.type ? state.form.stringMode : "",
    auth: state.form.area === 1 && "BIT" === state.form.type ? "ReadOnly" : state.form.auth,
    muid: state.$route.params.uid,
    unit: String(state.form.unit || "").trim(),
    conversionExpression: state.numericType ? String(state.form.conversionExpression || "").trim() : "",
    alarm: state.alarmStatus ? 1 : 0,
    alarmLevel: state.alarmStatus ? state.requiredNumber(state.form.alarmLevel) : 0,
    AlarmMessage: state.alarmStatus ? String(state.form.AlarmMessage || "").trim() : "",
    AlarmClearMessage: state.alarmStatus ? String(state.form.AlarmClearMessage || "").trim() : "",
    record: state.recordStatus ? 1 : 0,
    RecordType: endpointMap,
    recordInterval: state.recordStatus && endpointMap === 1 ? state.requiredNumber(state.form.recordInterval) : 0,
    RecordDataCharge: state.recordStatus && [0, 3].includes(endpointMap) ? String(state.form.RecordDataCharge || "").trim() : "",
    Description: String(state.form.Description || "").trim()
  };
}
function valid(recordItem) {
  if (["name", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].some(function (entryItem?: DynamicValue) {
    return toArray(String(recordItem[entryItem] || "")).length > 250;
  })) return false;
  if (!recordItem.name || !Number.isInteger(recordItem.station) || recordItem.station < 1 || recordItem.station > 247) return false;
  if (![0, 1].includes(recordItem.area) || !Number.isInteger(recordItem.address) || recordItem.address < 0 || recordItem.address > (recordItem.area === 0 ? 16383 : 3071)) return false;
  if (!state.availableTypes.includes(recordItem.type) || !["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordItem.auth)) return false;
  if (recordItem.area === 1 && "BIT" === recordItem.type && (!Number.isInteger(recordItem.bit) || recordItem.bit < 0 || recordItem.bit > 15 || "ReadOnly" !== recordItem.auth)) return false;
  if (state.numericType && !state.endianOptions.includes(recordItem.endian)) return false;
  if ("STRING" === recordItem.type && (!Number.isInteger(recordItem.stringLength) || recordItem.stringLength < 1 || recordItem.stringLength > 250 || !["H", "L", "D", "E"].includes(recordItem.stringMode))) return false;
  var normalizedText = String(recordItem.conversionExpression || "").trim();
  if (normalizedText) {
    var matchValue = normalizedText.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
      selectedValue = matchValue ? Number(matchValue[2]) : NaN;
    if (!state.numericType || !matchValue || !Number.isFinite(selectedValue) || "/" === matchValue[1] && selectedValue === 0 || "*" === matchValue[1] && selectedValue === 0 && "ReadOnly" !== recordItem.auth) return false;
  }
  if (recordItem.alarm === 1 && (!Number.isInteger(recordItem.alarmLevel) || recordItem.alarmLevel < 0 || recordItem.alarmLevel > 4 || !recordItem.AlarmMessage)) return false;
  if (recordItem.record === 1) {
    if (!Number.isInteger(recordItem.RecordType) || recordItem.RecordType < 0 || recordItem.RecordType > 3) return false;
    if (recordItem.RecordType === 1 && (!Number.isInteger(recordItem.recordInterval) || recordItem.recordInterval < 1)) return false;
    if ([0, 3].includes(recordItem.RecordType) && ("" === recordItem.RecordDataCharge || !Number.isFinite(Number(recordItem.RecordDataCharge)) || Number(recordItem.RecordDataCharge) < 0)) return false;
  }
  return true;
}
function save() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = state.payload(), state.valid(fieldValue)) {
            loopCursor.next = 4;
            break;
          }
          return message.error(state.$t("comli.invalidPoint")), loopCursor.abrupt("return");
        case 4:
          return state.submitting = true, loopCursor.prev = 5, fieldValue2 = state.editing ? comliApi.editCOMLIData({
            muid: state.$route.params.uid,
            uuid: state.form.uuid,
            data: fieldValue
          }) : comliApi.addCOMLIData(fieldValue), loopCursor.next = 9, fieldValue2;
        case 9:
          if (fieldValue3 = loopCursor.sent, fieldValue4 = state.editing ? 200 : 2002, fieldValue3.data && fieldValue3.data.code === fieldValue4) {
            loopCursor.next = 14;
            break;
          }
          return message.error(fieldValue3.data && fieldValue3.data.msg || state.$t("comli.saveFailed")), loopCursor.abrupt("return");
        case 14:
          return state.visible = false, message.success(state.$t("comli.saveSuccess")), loopCursor.next = 18, state.load();
        case 18:
          loopCursor.next = 23;
          break;
        case 20:
          loopCursor.prev = 20;
          loopCursor.t0 = loopCursor.catch(5);
          message.error(state.$t("comli.saveFailed"));
        case 23:
          return loopCursor.prev = 23, state.submitting = false, loopCursor.finish(23);
        case 26:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[5, 20, 23, 26]]);
  }))();
}
function remove(entryValue) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, comliApi.delCOMLIData({
            uuid: entryValue
          });
        case 3:
          if ((fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code)) {
            loopCursor.next = 7;
            break;
          }
          return message.error(fieldValue.data && fieldValue.data.msg || state.$t("comli.deleteFailed")), loopCursor.abrupt("return");
        case 7:
          return message.success(state.$t("comli.deleteSuccess")), loopCursor.next = 10, state.load();
        case 10:
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(0);
          message.error(state.$t("comli.deleteFailed"));
        case 15:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 12]]);
  }))();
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
  get drawerWidth() {return drawerWidth.value;},
  set drawerWidth(v: DynamicValue) {drawerWidth.value = v;},
  get form() {return form;},
  get availableTypes() {return availableTypes.value;},
  get numericType() {return numericType.value;},
  get endianOptions() {return endianOptions.value;},
  get columns() {return columns.value;},
  integerOrDefault: integerOrDefault,
  requiredNumber: requiredNumber,
  resize: resize,
  load: load,
  open: open,
  close: close,
  back: back,
  areaChanged: areaChanged,
  typeChanged: typeChanged,
  authText: authText,
  addressText: addressText,
  payload: payload,
  valid: valid,
  save: save,
  remove: remove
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
drawerWidth.value = 720;
onBeforeUnmount(function () {
  window.removeEventListener("resize", state.resize);
});
(() => {
  state.resize();
  window.addEventListener("resize", state.resize);
  state.load();
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/ComliModelData.css"></style>
