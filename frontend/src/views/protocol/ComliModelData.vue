<template>

<a-card :title="$t('comli.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="open()">
      {{ $t('comli.addPoint') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('comli.refresh') }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t('comli.back') }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
          <template #address="slotScope, slotData">
            {{ addressText(slotData) }}</template>
            <template #auth="slotScope">
              {{ authText(slotScope) }}</template>
              <template #action="slotScope, slotData">
                <a v-auth:role="'edit'" @click="open(slotData)">
                  {{ $t('comli.edit') }}</a>
                  <a-divider type="vertical">
                  </a-divider>
                  <a-popconfirm :title="$t('comli.confirmPointDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                    <a>
                      {{ $t('comli.delete') }}</a>
                    </a-popconfirm>
                  </template>
                </a-table>
                <a-drawer :open="visible" :title="editing?$t('comli.editPoint'):$t('comli.addPoint')" :width="drawerWidth" :body-style="{paddingBottom:'72px'}" @close="close">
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
import { mergeRecords } from "@/utils/common/collection";
import * as comliApi from "@/api/services/ComliApi";
import type { DynamicValue } from "@/types/dynamic";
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
const drawerWidth = __ref(undefined);
const availableTypes = __computed(function () {
  return sfcVm.form.area === 0 ? ["BIT"] : ["INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "BIT", "STRING"];
});
const numericType = __computed(function () {
  return !["BIT", "STRING"].includes(sfcVm.form.type);
});
const endianOptions = __computed(function () {
  return ["INT32", "UINT32", "FLOAT"].includes(sfcVm.form.type) ? ["LL", "LB", "BB", "BL"] : ["L", "B"];
});
const columns = __computed(function () {
  return [{
    title: sfcVm.$t("comli.name"),
    dataIndex: "name"
  }, {
    title: sfcVm.$t("comli.address"),
    key: "address",
    scopedSlots: {
      customRender: "address"
    }
  }, {
    title: sfcVm.$t("comli.dataType"),
    dataIndex: "type"
  }, {
    title: sfcVm.$t("comli.auth"),
    dataIndex: "auth",
    scopedSlots: {
      customRender: "auth"
    }
  }, {
    title: sfcVm.$t("comli.action"),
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
function requiredNumber(trimValueSecondary) {
  return null == trimValueSecondary || "string" == typeof trimValueSecondary && "" === trimValueSecondary.trim() ? NaN : Number(trimValueSecondary);
}
function resize() {
  sfcVm.drawerWidth = Math.min(720, Math.max(320, window.innerWidth));
}
function load() {
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, comliApi.getCOMLIDataList({
            muid: componentInstance.$route.params.uid
          });
        case 4:
          localValue = prevValue.sent;
          componentInstance.tableRows = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list) ? localValue.data.list : [];
          localValue.data && localValue.data.code === 0 || __message.error(localValue.data && localValue.data.msg || componentInstance.$t("comli.loadFailed"));
          prevValue.next = 13;
          break;
        case 9:
          prevValue.prev = 9;
          prevValue.t0 = prevValue.catch(1);
          componentInstance.tableRows = [];
          __message.error(componentInstance.$t("comli.loadFailed"));
        case 13:
          return prevValue.prev = 13, componentInstance.loading = false, prevValue.finish(13);
        case 16:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 9, 13, 16]]);
  }))();
}
function open(alarmValue) {
  var selectedValue = alarmValue || {};
  sfcVm.editing = Boolean(alarmValue);
  sfcVm.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
  sfcVm.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
  sfcVm.form = mergeRecords(mergeRecords(mergeRecords({}, entityRecord), selectedValue), {}, {
    station: sfcVm.integerOrDefault(selectedValue.station, entityRecord.station),
    area: sfcVm.integerOrDefault(selectedValue.area, entityRecord.area),
    address: sfcVm.integerOrDefault(selectedValue.address, entityRecord.address),
    bit: sfcVm.integerOrDefault(selectedValue.bit, entityRecord.bit),
    type: String(selectedValue.type || entityRecord.type).toUpperCase(),
    endian: String(selectedValue.endian || ""),
    stringLength: sfcVm.integerOrDefault(selectedValue.stringLength, entityRecord.stringLength),
    stringMode: String(selectedValue.stringMode || entityRecord.stringMode).toUpperCase(),
    auth: String(selectedValue.auth || entityRecord.auth),
    unit: String(selectedValue.unit || ""),
    conversionExpression: String(selectedValue.conversionExpression || ""),
    alarmLevel: sfcVm.integerOrDefault(selectedValue.alarmLevel, 0),
    AlarmMessage: String(selectedValue.AlarmMessage || ""),
    AlarmClearMessage: String(selectedValue.AlarmClearMessage || ""),
    RecordType: sfcVm.integerOrDefault(selectedValue.RecordType, 0),
    recordInterval: sfcVm.integerOrDefault(selectedValue.recordInterval, 0),
    RecordDataCharge: String(selectedValue.RecordDataCharge || ""),
    Description: String(selectedValue.Description || "")
  });
  sfcVm.form.area === 0 && (sfcVm.form.type = "BIT");
  sfcVm.form.area === 1 && "BIT" === sfcVm.form.type && (sfcVm.form.auth = "ReadOnly");
  sfcVm.visible = true;
}
function close() {
  sfcVm.submitting || (sfcVm.visible = false);
}
function back() {
  sfcVm.$router.push("/DeviceModel/COMLIModel");
}
function areaChanged(fieldValueSecondary) {
  fieldValueSecondary === 0 ? (sfcVm.form.type = "BIT", sfcVm.form.bit = 0, sfcVm.form.endian = "", sfcVm.form.conversionExpression = "") : sfcVm.availableTypes.includes(sfcVm.form.type) ? "BIT" === sfcVm.form.type && (sfcVm.form.auth = "ReadOnly") : (sfcVm.form.type = "INT16", sfcVm.form.endian = "L");
}
function typeChanged(currentValue) {
  "BIT" === currentValue ? (sfcVm.form.endian = "", sfcVm.form.conversionExpression = "", sfcVm.form.area === 1 && (sfcVm.form.auth = "ReadOnly")) : "STRING" === currentValue ? (sfcVm.form.endian = "", sfcVm.form.conversionExpression = "", sfcVm.form.stringMode = sfcVm.form.stringMode || "L") : sfcVm.form.endian = ["INT32", "UINT32", "FLOAT"].includes(currentValue) ? "LL" : "L";
}
function authText(fieldValue) {
  return sfcVm.$t(({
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
  var selectedValueSecondary = sfcVm.recordStatus ? sfcVm.requiredNumber(sfcVm.form.RecordType) : 0;
  return {
    name: String(sfcVm.form.name || "").trim(),
    station: Number(sfcVm.form.station),
    area: Number(sfcVm.form.area),
    address: Number(sfcVm.form.address),
    bit: Number(sfcVm.form.bit || 0),
    type: sfcVm.form.type,
    endian: sfcVm.numericType ? sfcVm.form.endian : "",
    stringLength: "STRING" === sfcVm.form.type ? Number(sfcVm.form.stringLength) : 0,
    stringMode: "STRING" === sfcVm.form.type ? sfcVm.form.stringMode : "",
    auth: sfcVm.form.area === 1 && "BIT" === sfcVm.form.type ? "ReadOnly" : sfcVm.form.auth,
    muid: sfcVm.$route.params.uid,
    unit: String(sfcVm.form.unit || "").trim(),
    conversionExpression: sfcVm.numericType ? String(sfcVm.form.conversionExpression || "").trim() : "",
    alarm: sfcVm.alarmStatus ? 1 : 0,
    alarmLevel: sfcVm.alarmStatus ? sfcVm.requiredNumber(sfcVm.form.alarmLevel) : 0,
    AlarmMessage: sfcVm.alarmStatus ? String(sfcVm.form.AlarmMessage || "").trim() : "",
    AlarmClearMessage: sfcVm.alarmStatus ? String(sfcVm.form.AlarmClearMessage || "").trim() : "",
    record: sfcVm.recordStatus ? 1 : 0,
    RecordType: selectedValueSecondary,
    recordInterval: sfcVm.recordStatus && selectedValueSecondary === 1 ? sfcVm.requiredNumber(sfcVm.form.recordInterval) : 0,
    RecordDataCharge: sfcVm.recordStatus && [0, 3].includes(selectedValueSecondary) ? String(sfcVm.form.RecordDataCharge || "").trim() : "",
    Description: String(sfcVm.form.Description || "").trim()
  };
}
function valid(recordItem) {
  if (["name", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].some(function (entryItem?: DynamicValue) {
    return toArray(String(recordItem[entryItem] || "")).length > 250;
  })) return false;
  if (!recordItem.name || !Number.isInteger(recordItem.station) || recordItem.station < 1 || recordItem.station > 247) return false;
  if (![0, 1].includes(recordItem.area) || !Number.isInteger(recordItem.address) || recordItem.address < 0 || recordItem.address > (recordItem.area === 0 ? 16383 : 3071)) return false;
  if (!sfcVm.availableTypes.includes(recordItem.type) || !["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordItem.auth)) return false;
  if (recordItem.area === 1 && "BIT" === recordItem.type && (!Number.isInteger(recordItem.bit) || recordItem.bit < 0 || recordItem.bit > 15 || "ReadOnly" !== recordItem.auth)) return false;
  if (sfcVm.numericType && !sfcVm.endianOptions.includes(recordItem.endian)) return false;
  if ("STRING" === recordItem.type && (!Number.isInteger(recordItem.stringLength) || recordItem.stringLength < 1 || recordItem.stringLength > 250 || !["H", "L", "D", "E"].includes(recordItem.stringMode))) return false;
  var normalizedText = String(recordItem.conversionExpression || "").trim();
  if (normalizedText) {
    var matchValue = normalizedText.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
      selectedValueTertiary = matchValue ? Number(matchValue[2]) : NaN;
    if (!sfcVm.numericType || !matchValue || !Number.isFinite(selectedValueTertiary) || "/" === matchValue[1] && selectedValueTertiary === 0 || "*" === matchValue[1] && selectedValueTertiary === 0 && "ReadOnly" !== recordItem.auth) return false;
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
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValueSecondary: DynamicValue, currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          if (currentValueSecondary = componentInstanceSecondary.payload(), componentInstanceSecondary.valid(currentValueSecondary)) {
            iteratorState.next = 4;
            break;
          }
          return __message.error(componentInstanceSecondary.$t("comli.invalidPoint")), iteratorState.abrupt("return");
        case 4:
          return componentInstanceSecondary.submitting = true, iteratorState.prev = 5, currentValueTertiary = componentInstanceSecondary.editing ? comliApi.editCOMLIData({
            muid: componentInstanceSecondary.$route.params.uid,
            uuid: componentInstanceSecondary.form.uuid,
            data: currentValueSecondary
          }) : comliApi.addCOMLIData(currentValueSecondary), iteratorState.next = 9, currentValueTertiary;
        case 9:
          if (currentValueQuaternary = iteratorState.sent, currentValueQuinary = componentInstanceSecondary.editing ? 200 : 2002, currentValueQuaternary.data && currentValueQuaternary.data.code === currentValueQuinary) {
            iteratorState.next = 14;
            break;
          }
          return __message.error(currentValueQuaternary.data && currentValueQuaternary.data.msg || componentInstanceSecondary.$t("comli.saveFailed")), iteratorState.abrupt("return");
        case 14:
          return componentInstanceSecondary.visible = false, __message.success(componentInstanceSecondary.$t("comli.saveSuccess")), iteratorState.next = 18, componentInstanceSecondary.load();
        case 18:
          iteratorState.next = 23;
          break;
        case 20:
          iteratorState.prev = 20;
          iteratorState.t0 = iteratorState.catch(5);
          __message.error(componentInstanceSecondary.$t("comli.saveFailed"));
        case 23:
          return iteratorState.prev = 23, componentInstanceSecondary.submitting = false, iteratorState.finish(23);
        case 26:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary, null, [[5, 20, 23, 26]]);
  }))();
}
function remove(entryValue) {
  var componentInstanceTertiary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueTertiary() {
    var currentValueSenary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.prev = 0, iteratorStateSecondary.next = 3, comliApi.delCOMLIData({
            uuid: entryValue
          });
        case 3:
          if ((currentValueSenary = iteratorStateSecondary.sent).data && currentValueSenary.data.code === 200) {
            iteratorStateSecondary.next = 7;
            break;
          }
          return __message.error(currentValueSenary.data && currentValueSenary.data.msg || componentInstanceTertiary.$t("comli.deleteFailed")), iteratorStateSecondary.abrupt("return");
        case 7:
          return __message.success(componentInstanceTertiary.$t("comli.deleteSuccess")), iteratorStateSecondary.next = 10, componentInstanceTertiary.load();
        case 10:
          iteratorStateSecondary.next = 15;
          break;
        case 12:
          iteratorStateSecondary.prev = 12;
          iteratorStateSecondary.t0 = iteratorStateSecondary.catch(0);
          __message.error(componentInstanceTertiary.$t("comli.deleteFailed"));
        case 15:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary, null, [[0, 12]]);
  }))();
}
const __state: Record<string, DynamicValue> = {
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
tableRows.value = [];
loading.value = false;
submitting.value = false;
visible.value = false;
editing.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
drawerWidth.value = 720;
__onBeforeUnmount(function () {
  window.removeEventListener("resize", sfcVm.resize);
});
(() => {
  sfcVm.resize();
  window.addEventListener("resize", sfcVm.resize);
  sfcVm.load();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/ComliModelData.css"></style>
