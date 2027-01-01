<template>

<a-card :title="$t('fins.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="openNew">
      {{ $t('fins.addPoint') }}</a-button>
      <a-button icon="export" @click="exportPoints">
        {{ $t('fins.export') }}</a-button>
        <a-upload accept=".xlsx" :multiple="false" :show-upload-list="false" :custom-request="importPoints" v-auth:role="'add'">
          <a-button icon="import" :loading="importing">
            {{ $t('fins.import') }}</a-button>
          </a-upload>
          <a-button icon="sync" :loading="loading" @click="load">
            {{ $t('fins.refresh') }}</a-button>
            <a-button icon="arrow-left" @click="back">
              {{ $t('fins.back') }}</a-button>
            </a-space>
            <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="pagination">
              <template #address="slotScope, slotData">
                {{ formatAddress(slotData) }}</template>
                <template #type="slotScope">
                  {{ types[slotScope]||slotScope }}</template>
                  <template #auth="slotScope">
                    {{ authName(slotScope) }}</template>
                    <template #action="slotScope, slotData">
                      <a v-auth:role="'edit'" @click="openEdit(slotData)">
                        {{ $t('fins.edit') }}</a>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-popconfirm :title="$t('fins.confirmPointDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                          <a>
                            {{ $t('fins.delete') }}</a>
                          </a-popconfirm>
                        </template>
                      </a-table>
                      <a-drawer :open="visible" :title="editing?$t('fins.editPoint'):$t('fins.addPoint')" :width="720" :body-style="{paddingBottom:'80px'}" @close="close">
                        <a-form layout="vertical">
                          <a-row :gutter="16">
                            <a-col :span="12">
                              <a-form-item :label="$t('fins.name')" :validate-status="errors.name?'error':''" :help="errors.name">
                                <a-input :maxlength="250" v-model:value="form.name">
                                </a-input>
                              </a-form-item>
                            </a-col>
                            <a-col :span="12">
                              <a-form-item :label="$t('fins.area')" :validate-status="errors.area?'error':''" :help="errors.area">
                                <a-select v-model:value="form.area">
                                  <template :key="item" v-for="item in areas">
                                    <a-select-option :value="item" >
                                      {{ item }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                              </a-col>
                            </a-row>
                            <a-row :gutter="16">
                              <template v-if="'EM'===form.area">
                                <a-col :span="'0'===form.type?6:8">
                                  <a-form-item :label="$t('fins.emBank')" :validate-status="errors.emBank?'error':''" :help="errors.emBank">
                                    <a-select v-model:value="form.emBank">
                                      <template :key="item.value" v-for="item in emBanks">
                                        <a-select-option :value="item.value" >
                                          {{ item.label }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <a-col :span="'EM'===form.area?'0'===form.type?6:8:'0'===form.type?8:12">
                                  <a-form-item :label="$t('fins.address')" :validate-status="errors.address?'error':''" :help="errors.address">
                                    <a-input-number class="full-width" :min="0" :max="65535" v-model:value="form.address">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                                <template v-if="'0'===form.type">
                                  <a-col :span="'EM'===form.area?6:8">
                                    <a-form-item :label="$t('fins.bit')" :validate-status="errors.bit?'error':''" :help="errors.bit">
                                      <a-input-number class="full-width" :min="0" :max="15" v-model:value="form.bit">
                                      </a-input-number>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <a-col :span="'EM'===form.area?'0'===form.type?6:8:'0'===form.type?8:12">
                                  <a-form-item :label="$t('fins.dataType')" :validate-status="errors.type?'error':''" :help="errors.type">
                                    <a-select v-model:value="form.type" @change="changeDataType">
                                      <template :key="index" v-for="(item, index) in types">
                                        <a-select-option :value="index" >
                                          {{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                                <a-row :gutter="16">
                                  <a-col :span="12">
                                    <a-form-item :label="$t('fins.auth')" :validate-status="errors.auth?'error':''" :help="errors.auth">
                                      <a-select v-model:value="form.auth">
                                        <a-select-option value="ReadOnly">
                                          {{ $t('fins.readOnly') }}</a-select-option>
                                          <a-select-option value="ReadWrite">
                                            {{ $t('fins.readWrite') }}</a-select-option>
                                            <a-select-option value="WriteOnly">
                                              {{ $t('fins.writeOnly') }}</a-select-option>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="12">
                                          <a-form-item :label="$t('fins.unit')" :validate-status="errors.unit?'error':''" :help="errors.unit">
                                            <a-input :maxlength="250" v-model:value="form.unit">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                      <template v-if="stringTypes.includes(form.type)">
                                        <a-row :gutter="16">
                                          <a-col :span="12">
                                            <a-form-item :label="$t('fins.wordCount')" :validate-status="errors.wordCount?'error':''" :help="errors.wordCount">
                                              <a-input-number class="full-width" :min="1" :max="65535" v-model:value="form.wordCount">
                                              </a-input-number>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="12">
                                            <a-form-item :label="$t('fins.stringLength')" :validate-status="errors.stringMaxLength?'error':''" :help="errors.stringMaxLength">
                                              <a-input-number class="full-width" :min="1" :max="maxStoredStringLength" v-model:value="form.stringMaxLength">
                                              </a-input-number>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </template>
                                      <template v-if="multiWordTypes.includes(form.type)||'1'===form.type||byteTypes.includes(form.type)">
                                        <a-row :gutter="16">
                                          <template v-if="multiWordTypes.includes(form.type)">
                                            <a-col :span="12">
                                              <a-form-item :label="$t('fins.wordOrder')" :validate-status="errors.wordOrder?'error':''" :help="errors.wordOrder">
                                                <a-select v-model:value="form.wordOrder">
                                                  <a-select-option value="low">
                                                    {{ $t('fins.lowWordFirst') }}</a-select-option>
                                                    <a-select-option value="high">
                                                      {{ $t('fins.highWordFirst') }}</a-select-option>
                                                    </a-select>
                                                  </a-form-item>
                                                </a-col>
                                              </template>
                                              <template v-if="'1'===form.type">
                                                <a-col :span="12">
                                                  <a-form-item :label="$t('fins.byteMode')" :validate-status="errors.isHaveUnsigned?'error':''" :help="errors.isHaveUnsigned">
                                                    <a-select v-model:value="form.isHaveUnsigned">
                                                      <a-select-option :value="0">
                                                        {{ $t('fins.signed') }}</a-select-option>
                                                        <a-select-option :value="1">
                                                          {{ $t('fins.unsigned') }}</a-select-option>
                                                        </a-select>
                                                      </a-form-item>
                                                    </a-col>
                                                  </template>
                                                  <template v-if="byteTypes.includes(form.type)">
                                                    <a-col :span="12">
                                                      <a-form-item :label="$t('fins.bytePosition')" :validate-status="errors.bytePosition?'error':''" :help="errors.bytePosition">
                                                        <a-select v-model:value="form.bytePosition">
                                                          <a-select-option value="low">
                                                            {{ $t('fins.lowByte') }}</a-select-option>
                                                            <a-select-option value="high">
                                                              {{ $t('fins.highByte') }}</a-select-option>
                                                            </a-select>
                                                          </a-form-item>
                                                        </a-col>
                                                      </template>
                                                    </a-row>
                                                  </template>
                                                  <template v-if="numericTypes.includes(form.type)">
                                                    <a-row :gutter="16">
                                                      <a-col :span="12">
                                                        <a-form-item :label="$t('fins.conversion')" :validate-status="errors.conversionExpression?'error':''" :help="errors.conversionExpression">
                                                          <a-input :maxlength="250" :placeholder="$t('fins.conversionPlaceholder')" v-model:value="form.conversionExpression">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                    </a-row>
                                                  </template>
                                                  <a-row :gutter="16">
                                                    <a-col :span="12">
                                                      <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                                        <a-tooltip placement="top">
                                                          <template #title>
                                                            <span>
                                                              {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                            </template>
                                                            <a-select v-model:value="alarmStatus" @change="alarmCharge">
                                                              <a-select-option :value="1">
                                                                {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                <a-select-option :value="0">
                                                                  {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                </a-select>
                                                              </a-tooltip>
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
                                                                          <template v-if="recordStatus">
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
                                                                                  </template>
                                                                                  <template v-if="!(!recordStatus||0!==form.RecordType&amp;&amp;3!==form.RecordType)">
                                                                                    <a-col :span="12">
                                                                                      <a-form-item :label="0===form.RecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')" :validate-status="errors.RecordDataCharge?'error':''" :help="errors.RecordDataCharge">
                                                                                        <a-input :maxlength="250" v-model:value="form.RecordDataCharge">
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                    </a-col>
                                                                                  </template>
                                                                                  <template v-if="recordStatus&amp;&amp;1===form.RecordType">
                                                                                    <a-col :span="12">
                                                                                      <a-form-item :label="$t('dataModel.editData.dataRecordTime')" :validate-status="errors.recordInterval?'error':''" :help="errors.recordInterval">
                                                                                        <a-input-number class="full-width" :min="1" v-model:value="form.recordInterval">
                                                                                        </a-input-number>
                                                                                      </a-form-item>
                                                                                    </a-col>
                                                                                  </template>
                                                                                </a-row>
                                                                              </template>
                                                                              <a-row :gutter="16">
                                                                                <a-col :span="24">
                                                                                  <a-form-item :label="$t('fins.description')" :validate-status="errors.Description?'error':''" :help="errors.Description">
                                                                                    <a-textarea :rows="3" :maxlength="250" v-model:value="form.Description">
                                                                                    </a-textarea>
                                                                                  </a-form-item>
                                                                                </a-col>
                                                                              </a-row>
                                                                            </a-form>
                                                                            <div class="drawer-footer">
                                                                              <a-button class="footer-action" type="primary" :loading="submitting" @click="save">
                                                                                {{ $t('fins.save') }}</a-button>
                                                                                <a-button :disabled="submitting" @click="close">
                                                                                  {{ $t('fins.cancel') }}</a-button>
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
import * as finsApi from "@/api/services/FinsApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
defineOptions({ name: "FinsModelData" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var entityRecord: Record<string, DynamicValue> = {
    name: "",
    area: "DM",
    emBank: 0,
    address: 0,
    bit: 0,
    wordCount: 1,
    wordOrder: "low",
    bytePosition: "low",
    type: "3",
    auth: "ReadOnly",
    stringMaxLength: 0,
    isHaveUnsigned: 0,
    unit: "",
    conversionExpression: "",
    alarmLevel: 0,
    AlarmMessage: "",
    AlarmClearMessage: "",
    RecordType: 0,
    recordInterval: 0,
    RecordDataCharge: "",
    Description: ""
  },
  nameRecord: Record<string, DynamicValue> = {
    Name: "name",
    "Memory Area": "area",
    "EM Bank": "emBank",
    Address: "address",
    Bit: "bit",
    "Buffer Words": "wordCount",
    "Word Order": "wordOrder",
    "Byte Position": "bytePosition",
    "Data Type": "type",
    Access: "auth",
    "Maximum Characters": "stringMaxLength",
    "BYTE Unsigned (0/1)": "isHaveUnsigned",
    Unit: "unit",
    Conversion: "conversionExpression",
    "Alarm (0/1)": "alarm",
    "Alarm Level (0-4)": "alarmLevel",
    "Alarm Message": "AlarmMessage",
    "Alarm Clear Message": "AlarmClearMessage",
    "History (0/1)": "record",
    "Record Mode (0-3)": "RecordType",
    "Record Interval (seconds)": "recordInterval",
    "Trigger Value": "RecordDataCharge",
    Description: "Description",
    "Model Type (Do Not Modify)": "modeltype",
    "Data ID (Do Not Modify, Leave Empty to Add)": "uuid"
  };
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const tableRows = __ref(undefined);
const loading = __ref(undefined);
const importing = __ref(undefined);
const submitting = __ref(undefined);
const visible = __ref(undefined);
const editing = __ref(undefined);
const recordStatus = __ref(undefined);
const alarmStatus = __ref(undefined);
const errors = __ref(undefined);
const pagination = __ref(undefined);
const areas = __ref(undefined);
const emBanks = __ref(undefined);
const stringTypes = __ref(undefined);
const maxStoredStringLength = __ref(undefined);
const byteTypes = __ref(undefined);
const multiWordTypes = __ref(undefined);
const numericTypes = __ref(undefined);
const types = __ref(undefined);
const columns = __computed(function () {
  return [{
    title: sfcVm.$t("fins.name"),
    dataIndex: "name"
  }, {
    title: sfcVm.$t("fins.address"),
    key: "address",
    scopedSlots: {
      customRender: "address"
    }
  }, {
    title: sfcVm.$t("fins.dataType"),
    dataIndex: "type",
    scopedSlots: {
      customRender: "type"
    }
  }, {
    title: sfcVm.$t("fins.auth"),
    dataIndex: "auth",
    scopedSlots: {
      customRender: "auth"
    }
  }, {
    title: sfcVm.$t("fins.action"),
    key: "action",
    width: 130,
    scopedSlots: {
      customRender: "action"
    }
  }];
});
function exportPoints() {
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (componentInstance.tableRows.length) {
            prevValue.next = 3;
            break;
          }
          return __message.warning(componentInstance.$t("fins.exportEmpty")), prevValue.abrupt("return");
        case 3:
          return localValue = componentInstance.tableRows.map(function (entryItem?: DynamicValue) {
            var resultRecord: DynamicValue = {};
            return Object.keys(nameRecord).forEach(function (entryItemSecondary?: DynamicValue) {
              var item2Value = nameRecord[entryItemSecondary];
              resultRecord[entryItemSecondary] = "type" === item2Value ? componentInstance.types[entryItem.type] || entryItem.type : entryItem[item2Value];
            }), resultRecord["Model Type (Do Not Modify)"] = 25, resultRecord;
          }), prevValue.next = 6, excelExportUtils.cloneExportDescriptor(localValue, nameRecord, "Omron-FINS-Points", "", false);
        case 6:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))();
}
function importPoints(fileValue, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var componentInstanceSecondary = sfcVm,
    fileValueSecondary = fileValue.file,
    onProgressValue = fileValue.onProgress,
    onSuccessValue = fileValue.onSuccess,
    onErrorValue = fileValue.onError;
  if (!fileValueSecondary || !/\.xlsx$/i.test(fileValueSecondary.name || "") || fileValueSecondary.size <= 0 || fileValueSecondary.size > 10485760) {
    var errorInstance = new Error(sfcVm.$t("fins.invalidImportFile"));
    return __message.error(errorInstance.message), void (onErrorValue && onErrorValue(errorInstance));
  }
  var formData = new FormData();
  formData.append("file", fileValueSecondary);
  sfcVm.importing = true;
  finsApi.importFinsData(sfcVm.$route.params.uid, formData, {
    onUploadProgress: function (pagination?: DynamicValue) {
      onProgressValue && pagination.total && onProgressValue({
        percent: Math.round(100 * pagination.loaded / pagination.total)
      }, fileValueSecondary);
    }
  }).then(function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var resolvedValue = runAsync(getAsyncRuntime().mark(function resolveValueSecondary(response?: DynamicValue) {
      return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
        for (;;) switch (iteratorState.prev = iteratorState.next) {
          case 0:
            if (response.data && response.data.code === 0) {
              iteratorState.next = 2;
              break;
            }
            throw new Error(response.data && response.data.msg ? response.data.msg : componentInstanceSecondary.$t("fins.importFailed"));
          case 2:
            return onSuccessValue && onSuccessValue(response.data, fileValueSecondary), __message.success(componentInstanceSecondary.$t("fins.importSuccess", {
              count: response.data.count || 0
            })), iteratorState.next = 6, componentInstanceSecondary.load();
          case 6:
          case "end":
            return iteratorState.stop();
        }
      }, resolveValueSecondary);
    }));
    return function (currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return resolvedValue.apply(sfcVm, arguments as DynamicValue);
    };
  }()).catch(function (messageValue?: DynamicValue) {
    __message.error(messageValue.message || componentInstanceSecondary.$t("fins.importFailed"));
    onErrorValue && onErrorValue(messageValue);
  }).finally(function () {
    componentInstanceSecondary.importing = false;
  });
}
function openNew() {
  sfcVm.open();
}
function openEdit(fieldValue) {
  sfcVm.open(fieldValue);
}
function integerOrDefault(trimValue, entryValue) {
  if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return entryValue;
  var numericValue = Number(trimValue);
  return Number.isInteger(numericValue) ? numericValue : entryValue;
}
function authName(dataValue) {
  return sfcVm.$t(({
    ReadOnly: "fins.readOnly",
    ReadWrite: "fins.readWrite",
    WriteOnly: "fins.writeOnly"
  } as Record<string, DynamicValue>)[dataValue] || dataValue);
}
function formatAddress(recordData) {
  var selectedValue = Number(recordData.emBank) || 0,
    selectedValueSecondary = "EM" === recordData.area ? "E".concat(selectedValue.toString(16).toUpperCase()) : recordData.area,
    selectedValueTertiary = "0" === recordData.type ? ".".concat(recordData.bit || 0) : "";
  return "".concat(selectedValueSecondary, ":").concat(recordData.address).concat(selectedValueTertiary);
}
function load() {
  var componentInstanceTertiary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueTertiary() {
    var currentValueSecondary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return componentInstanceTertiary.loading = true, iteratorStateSecondary.prev = 1, iteratorStateSecondary.next = 4, finsApi.getFinsDataList({
            muid: componentInstanceTertiary.$route.params.uid
          });
        case 4:
          if ((currentValueSecondary = iteratorStateSecondary.sent).data && currentValueSecondary.data.code === 0 && Array.isArray(currentValueSecondary.data.list)) {
            iteratorStateSecondary.next = 9;
            break;
          }
          return componentInstanceTertiary.tableRows = [], __message.error(currentValueSecondary.data && currentValueSecondary.data.msg ? currentValueSecondary.data.msg : componentInstanceTertiary.$t("fins.loadFailed")), iteratorStateSecondary.abrupt("return");
        case 9:
          componentInstanceTertiary.tableRows = currentValueSecondary.data.list;
          iteratorStateSecondary.next = 16;
          break;
        case 12:
          iteratorStateSecondary.prev = 12;
          iteratorStateSecondary.t0 = iteratorStateSecondary.catch(1);
          componentInstanceTertiary.tableRows = [];
          __message.error(componentInstanceTertiary.$t("fins.loadFailed"));
        case 16:
          return iteratorStateSecondary.prev = 16, componentInstanceTertiary.loading = false, iteratorStateSecondary.finish(16);
        case 19:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary, null, [[1, 12, 16, 19]]);
  }))();
}
function open(recordValue) {
  sfcVm.editing = Boolean(recordValue);
  sfcVm.errors = {};
  sfcVm.recordStatus = recordValue && Number(recordValue.record) === 1 ? 1 : 0;
  sfcVm.alarmStatus = recordValue && Number(recordValue.alarm) === 1 ? 1 : 0;
  var selectedValueQuaternary = recordValue || {};
  sfcVm.form = mergeRecords(mergeRecords(mergeRecords({}, entityRecord), selectedValueQuaternary), {}, {
    name: String(selectedValueQuaternary.name || ""),
    area: String(selectedValueQuaternary.area || entityRecord.area),
    emBank: sfcVm.integerOrDefault(selectedValueQuaternary.emBank, entityRecord.emBank),
    address: sfcVm.integerOrDefault(selectedValueQuaternary.address, entityRecord.address),
    bit: sfcVm.integerOrDefault(selectedValueQuaternary.bit, entityRecord.bit),
    wordCount: sfcVm.integerOrDefault(selectedValueQuaternary.wordCount, entityRecord.wordCount),
    wordOrder: String(selectedValueQuaternary.wordOrder || entityRecord.wordOrder),
    bytePosition: String(selectedValueQuaternary.bytePosition || entityRecord.bytePosition),
    type: String(selectedValueQuaternary.type || entityRecord.type),
    auth: String(selectedValueQuaternary.auth || entityRecord.auth),
    stringMaxLength: sfcVm.integerOrDefault(selectedValueQuaternary.stringMaxLength, entityRecord.stringMaxLength),
    isHaveUnsigned: sfcVm.integerOrDefault(selectedValueQuaternary.isHaveUnsigned, entityRecord.isHaveUnsigned),
    unit: String(selectedValueQuaternary.unit || ""),
    conversionExpression: String(selectedValueQuaternary.conversionExpression || ""),
    alarmLevel: sfcVm.integerOrDefault(selectedValueQuaternary.alarmLevel, entityRecord.alarmLevel),
    AlarmMessage: String(selectedValueQuaternary.AlarmMessage || ""),
    AlarmClearMessage: String(selectedValueQuaternary.AlarmClearMessage || ""),
    RecordType: sfcVm.integerOrDefault(selectedValueQuaternary.RecordType, entityRecord.RecordType),
    recordInterval: sfcVm.integerOrDefault(selectedValueQuaternary.recordInterval, entityRecord.recordInterval),
    RecordDataCharge: String(selectedValueQuaternary.RecordDataCharge || ""),
    Description: String(selectedValueQuaternary.Description || "")
  });
  sfcVm.visible = true;
}
function changeDataType(optionValue) {
  if (sfcVm.numericTypes.includes(optionValue) || (__setProperty(sfcVm.form, "conversionExpression", ""), __deleteProperty(sfcVm.errors, "conversionExpression")), sfcVm.stringTypes.includes(optionValue)) {
    var numericValueSecondary = Number(sfcVm.form.stringMaxLength);
    (!Number.isInteger(numericValueSecondary) || numericValueSecondary < 1 || numericValueSecondary > 250) && (numericValueSecondary = 16);
    var selectedValueQuinary = "16" === optionValue ? numericValueSecondary : Math.ceil(numericValueSecondary / 2),
      numericValueTertiary = Number(sfcVm.form.wordCount);
    (!Number.isInteger(numericValueTertiary) || numericValueTertiary < selectedValueQuinary || numericValueTertiary > 65535) && (numericValueTertiary = selectedValueQuinary);
    __setProperty(sfcVm.form, "stringMaxLength", numericValueSecondary);
    __setProperty(sfcVm.form, "wordCount", numericValueTertiary);
    __deleteProperty(sfcVm.errors, "stringMaxLength");
    __deleteProperty(sfcVm.errors, "wordCount");
  }
}
function close() {
  sfcVm.submitting || (sfcVm.visible = false);
}
function pointWordCount(recordItem) {
  var resultRecordSecondary: Record<string, DynamicValue> = {
    4: 2,
    7: 2,
    9: 2,
    20: 2,
    8: 4,
    10: 4,
    18: 4,
    21: 4
  };
  return resultRecordSecondary[recordItem.type] ? resultRecordSecondary[recordItem.type] : "16" === recordItem.type ? Math.max(recordItem.wordCount, recordItem.stringMaxLength) : "17" === recordItem.type ? Math.max(recordItem.wordCount, Math.ceil(recordItem.stringMaxLength / 2)) : 1;
}
function requiredNumber(trimValueSecondary) {
  return null == trimValueSecondary || "string" == typeof trimValueSecondary && "" === trimValueSecondary.trim() ? NaN : Number(trimValueSecondary);
}
function validatePoint(recordInfo) {
  var resultRecordTertiary: DynamicValue = {};
  (recordInfo.name ? toArray(recordInfo.name).length > 250 && (resultRecordTertiary.name = sfcVm.$t("fins.invalidPoint")) : resultRecordTertiary.name = sfcVm.$t("fins.required"), toArray(String(recordInfo.unit || "")).length > 250 && (resultRecordTertiary.unit = sfcVm.$t("fins.invalidPoint")), toArray(String(recordInfo.conversionExpression || "")).length > 250 && (resultRecordTertiary.conversionExpression = sfcVm.$t("fins.invalidPoint")), toArray(String(recordInfo.AlarmMessage || "")).length > 250 && (resultRecordTertiary.AlarmMessage = sfcVm.$t("fins.invalidPoint")), toArray(String(recordInfo.AlarmClearMessage || "")).length > 250 && (resultRecordTertiary.AlarmClearMessage = sfcVm.$t("fins.invalidPoint")), toArray(String(recordInfo.RecordDataCharge || "")).length > 250 && (resultRecordTertiary.RecordDataCharge = sfcVm.$t("fins.invalidPoint")), toArray(String(recordInfo.Description || "")).length > 250 && (resultRecordTertiary.Description = sfcVm.$t("fins.invalidPoint")), sfcVm.areas.includes(recordInfo.area) || (resultRecordTertiary.area = sfcVm.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.address) || recordInfo.address < 0 || recordInfo.address > 65535) && (resultRecordTertiary.address = sfcVm.$t("fins.invalidPoint")), "EM" === recordInfo.area && (!Number.isInteger(recordInfo.emBank) || recordInfo.emBank < 0 || recordInfo.emBank > 24) && (resultRecordTertiary.emBank = sfcVm.$t("fins.invalidPoint")), "0" === recordInfo.type && (!Number.isInteger(recordInfo.bit) || recordInfo.bit < 0 || recordInfo.bit > 15) && (resultRecordTertiary.bit = sfcVm.$t("fins.invalidPoint")), Object.prototype.hasOwnProperty.call(sfcVm.types, recordInfo.type) || (resultRecordTertiary.type = sfcVm.$t("fins.invalidPoint")), ["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordInfo.auth) || (resultRecordTertiary.auth = sfcVm.$t("fins.invalidPoint")), sfcVm.multiWordTypes.includes(recordInfo.type) && !["low", "high"].includes(recordInfo.wordOrder) && (resultRecordTertiary.wordOrder = sfcVm.$t("fins.invalidPoint")), sfcVm.byteTypes.includes(recordInfo.type) && !["low", "high"].includes(recordInfo.bytePosition) && (resultRecordTertiary.bytePosition = sfcVm.$t("fins.invalidPoint")), "1" !== recordInfo.type || [0, 1].includes(recordInfo.isHaveUnsigned) || (resultRecordTertiary.isHaveUnsigned = sfcVm.$t("fins.invalidPoint")), sfcVm.stringTypes.includes(recordInfo.type)) && ((!Number.isInteger(recordInfo.wordCount) || recordInfo.wordCount < 1 || recordInfo.wordCount > 65535) && (resultRecordTertiary.wordCount = sfcVm.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.stringMaxLength) || recordInfo.stringMaxLength < 1 || recordInfo.stringMaxLength > 250) && (resultRecordTertiary.stringMaxLength = sfcVm.$t("fins.invalidPoint")));
  var conversionExpressionValue = recordInfo.conversionExpression;
  if (conversionExpressionValue) {
    var matchValue = conversionExpressionValue.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
      selectedValueSenary = matchValue ? Number(matchValue[2]) : NaN;
    (!sfcVm.numericTypes.includes(recordInfo.type) || !matchValue || !Number.isFinite(selectedValueSenary) || "/" === matchValue[1] && selectedValueSenary === 0 || "*" === matchValue[1] && selectedValueSenary === 0 && "ReadOnly" !== recordInfo.auth) && (resultRecordTertiary.conversionExpression = sfcVm.$t("fins.invalidConversion"));
  }
  if (sfcVm.alarmStatus && (!Number.isInteger(recordInfo.alarmLevel) || recordInfo.alarmLevel < 0 || recordInfo.alarmLevel > 4) && (resultRecordTertiary.alarmLevel = sfcVm.$t("fins.invalidPoint")), sfcVm.alarmStatus && !String(recordInfo.AlarmMessage || "").trim() && (resultRecordTertiary.AlarmMessage = sfcVm.$t("fins.required")), sfcVm.recordStatus && ((!Number.isInteger(recordInfo.RecordType) || recordInfo.RecordType < 0 || recordInfo.RecordType > 3) && (resultRecordTertiary.RecordType = sfcVm.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.recordInterval) || recordInfo.recordInterval < 0 || recordInfo.RecordType === 1 && recordInfo.recordInterval < 1) && (resultRecordTertiary.recordInterval = sfcVm.$t("fins.invalidPoint")), [0, 3].includes(recordInfo.RecordType))) {
    var numericValueQuaternary = Number(recordInfo.RecordDataCharge);
    ("" === String(recordInfo.RecordDataCharge).trim() || !Number.isFinite(numericValueQuaternary) || numericValueQuaternary < 0) && (resultRecordTertiary.RecordDataCharge = sfcVm.$t("fins.invalidPoint"));
  }
  var pointWordCountValue = sfcVm.pointWordCount(recordInfo);
  return Number.isInteger(recordInfo.address) && (pointWordCountValue < 1 || pointWordCountValue > 65535 || recordInfo.address + pointWordCountValue > 65536) && (resultRecordTertiary.address = sfcVm.$t("fins.invalidPoint")), sfcVm.errors = resultRecordTertiary, Object.keys(resultRecordTertiary).length === 0;
}
function buildPayload() {
  var selectedValueSeptenary = sfcVm.recordStatus ? sfcVm.requiredNumber(sfcVm.form.RecordType) : 0;
  return {
    name: String(sfcVm.form.name || "").trim(),
    muid: sfcVm.$route.params.uid,
    area: sfcVm.form.area,
    emBank: "EM" === sfcVm.form.area ? sfcVm.requiredNumber(sfcVm.form.emBank) : 0,
    address: sfcVm.requiredNumber(sfcVm.form.address),
    bit: "0" === sfcVm.form.type ? sfcVm.requiredNumber(sfcVm.form.bit) : 0,
    wordCount: sfcVm.stringTypes.includes(sfcVm.form.type) ? sfcVm.requiredNumber(sfcVm.form.wordCount) : 1,
    wordOrder: sfcVm.multiWordTypes.includes(sfcVm.form.type) ? sfcVm.form.wordOrder : "low",
    bytePosition: sfcVm.byteTypes.includes(sfcVm.form.type) ? sfcVm.form.bytePosition : "low",
    type: sfcVm.form.type,
    auth: sfcVm.form.auth,
    stringMaxLength: sfcVm.stringTypes.includes(sfcVm.form.type) ? sfcVm.requiredNumber(sfcVm.form.stringMaxLength) : 0,
    isHaveUnsigned: "1" === sfcVm.form.type ? sfcVm.requiredNumber(sfcVm.form.isHaveUnsigned) : 0,
    unit: String(sfcVm.form.unit || "").trim(),
    conversionExpression: sfcVm.numericTypes.includes(sfcVm.form.type) ? String(sfcVm.form.conversionExpression || "").trim() : "",
    alarm: sfcVm.alarmStatus ? 1 : 0,
    alarmLevel: sfcVm.alarmStatus ? sfcVm.requiredNumber(sfcVm.form.alarmLevel) : 0,
    AlarmMessage: sfcVm.alarmStatus ? String(sfcVm.form.AlarmMessage || "") : "",
    AlarmClearMessage: sfcVm.alarmStatus ? String(sfcVm.form.AlarmClearMessage || "") : "",
    record: sfcVm.recordStatus ? 1 : 0,
    RecordType: selectedValueSeptenary,
    recordInterval: sfcVm.recordStatus && selectedValueSeptenary === 1 ? sfcVm.requiredNumber(sfcVm.form.recordInterval) : 0,
    RecordDataCharge: sfcVm.recordStatus && [0, 3].includes(selectedValueSeptenary) ? String(sfcVm.form.RecordDataCharge || "") : "",
    Description: String(sfcVm.form.Description || "")
  };
}
function save() {
  var componentInstanceQuaternary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary() {
    var currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue, currentValueSenary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          if (!componentInstanceQuaternary.submitting) {
            iteratorStateTertiary.next = 2;
            break;
          }
          return iteratorStateTertiary.abrupt("return");
        case 2:
          if (currentValueTertiary = componentInstanceQuaternary.buildPayload(), componentInstanceQuaternary.validatePoint(currentValueTertiary)) {
            iteratorStateTertiary.next = 6;
            break;
          }
          return __message.error(componentInstanceQuaternary.$t("fins.invalidPoint")), iteratorStateTertiary.abrupt("return");
        case 6:
          return componentInstanceQuaternary.submitting = true, iteratorStateTertiary.prev = 7, currentValueQuaternary = componentInstanceQuaternary.editing ? finsApi.editFinsData({
            muid: componentInstanceQuaternary.$route.params.uid,
            uuid: componentInstanceQuaternary.form.uuid,
            data: currentValueTertiary
          }) : finsApi.addFinsData(currentValueTertiary), iteratorStateTertiary.next = 11, currentValueQuaternary;
        case 11:
          if (currentValueQuinary = iteratorStateTertiary.sent, currentValueSenary = componentInstanceQuaternary.editing ? 200 : 2002, currentValueQuinary.data && currentValueQuinary.data.code === currentValueSenary) {
            iteratorStateTertiary.next = 16;
            break;
          }
          return __message.error(currentValueQuinary.data && currentValueQuinary.data.msg ? currentValueQuinary.data.msg : componentInstanceQuaternary.$t("fins.saveFailed")), iteratorStateTertiary.abrupt("return");
        case 16:
          return componentInstanceQuaternary.visible = false, __message.success(componentInstanceQuaternary.$t("fins.saveSuccess")), iteratorStateTertiary.next = 20, componentInstanceQuaternary.load();
        case 20:
          iteratorStateTertiary.next = 25;
          break;
        case 22:
          iteratorStateTertiary.prev = 22;
          iteratorStateTertiary.t0 = iteratorStateTertiary.catch(7);
          __message.error(componentInstanceQuaternary.$t("fins.saveFailed"));
        case 25:
          return iteratorStateTertiary.prev = 25, componentInstanceQuaternary.submitting = false, iteratorStateTertiary.finish(25);
        case 28:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[7, 22, 25, 28]]);
  }))();
}
function remove(inputValue) {
  var componentInstanceQuinary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuinary() {
    var currentValueSeptenary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.prev = 0, iteratorStateQuaternary.next = 3, finsApi.delFinsData({
            uuid: inputValue
          });
        case 3:
          if ((currentValueSeptenary = iteratorStateQuaternary.sent).data && currentValueSeptenary.data.code === 200) {
            iteratorStateQuaternary.next = 7;
            break;
          }
          return __message.error(currentValueSeptenary.data && currentValueSeptenary.data.msg ? currentValueSeptenary.data.msg : componentInstanceQuinary.$t("fins.deleteFailed")), iteratorStateQuaternary.abrupt("return");
        case 7:
          return __message.success(componentInstanceQuinary.$t("fins.deleteSuccess")), iteratorStateQuaternary.next = 10, componentInstanceQuinary.load();
        case 10:
          iteratorStateQuaternary.next = 15;
          break;
        case 12:
          iteratorStateQuaternary.prev = 12;
          iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(0);
          __message.error(componentInstanceQuinary.$t("fins.deleteFailed"));
        case 15:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary, null, [[0, 12]]);
  }))();
}
function back() {
  sfcVm.$router.push("/DeviceModel/FinsModel");
}
function alarmCharge(resultValue) {
  sfcVm.alarmStatus = Number(resultValue) === 1 ? 1 : 0;
  sfcVm.alarmStatus && (sfcVm.form.alarmLevel = 0);
  __deleteProperty(sfcVm.errors, "alarmLevel");
  __deleteProperty(sfcVm.errors, "AlarmMessage");
}
function recordCharge(cellValue) {
  sfcVm.recordStatus = Number(cellValue) === 1 ? 1 : 0;
  __deleteProperty(sfcVm.errors, "RecordType");
  __deleteProperty(sfcVm.errors, "recordInterval");
  __deleteProperty(sfcVm.errors, "RecordDataCharge");
}
const __state: Record<string, DynamicValue> = {
  get tableRows() {return tableRows.value;},
  set tableRows(v: DynamicValue) {tableRows.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get importing() {return importing.value;},
  set importing(v: DynamicValue) {importing.value = v;},
  get submitting() {return submitting.value;},
  set submitting(v: DynamicValue) {submitting.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get editing() {return editing.value;},
  set editing(v: DynamicValue) {editing.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get errors() {return errors.value;},
  set errors(v: DynamicValue) {errors.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get areas() {return areas.value;},
  set areas(v: DynamicValue) {areas.value = v;},
  get emBanks() {return emBanks.value;},
  set emBanks(v: DynamicValue) {emBanks.value = v;},
  get stringTypes() {return stringTypes.value;},
  set stringTypes(v: DynamicValue) {stringTypes.value = v;},
  get maxStoredStringLength() {return maxStoredStringLength.value;},
  set maxStoredStringLength(v: DynamicValue) {maxStoredStringLength.value = v;},
  get byteTypes() {return byteTypes.value;},
  set byteTypes(v: DynamicValue) {byteTypes.value = v;},
  get multiWordTypes() {return multiWordTypes.value;},
  set multiWordTypes(v: DynamicValue) {multiWordTypes.value = v;},
  get numericTypes() {return numericTypes.value;},
  set numericTypes(v: DynamicValue) {numericTypes.value = v;},
  get types() {return types.value;},
  set types(v: DynamicValue) {types.value = v;},
  get form() {return form;},
  get columns() {return columns.value;},
  exportPoints: exportPoints,
  importPoints: importPoints,
  openNew: openNew,
  openEdit: openEdit,
  integerOrDefault: integerOrDefault,
  authName: authName,
  formatAddress: formatAddress,
  load: load,
  open: open,
  changeDataType: changeDataType,
  close: close,
  pointWordCount: pointWordCount,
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
importing.value = false;
submitting.value = false;
visible.value = false;
editing.value = false;
recordStatus.value = 0;
alarmStatus.value = 0;
errors.value = {};
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
areas.value = ["CIO", "DM", "WR", "HR", "AR", "EM"];
emBanks.value = Array.from({
  length: 25
}, function (itemValue?: DynamicValue, itemIndex?: DynamicValue) {
  return {
    value: itemIndex,
    label: "E".concat(itemIndex.toString(16).toUpperCase())
  };
});
stringTypes.value = ["16", "17"];
maxStoredStringLength.value = 250;
byteTypes.value = ["1", "2", "5", "22"];
multiWordTypes.value = ["4", "7", "8", "9", "10", "18", "20", "21"];
numericTypes.value = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "18", "19", "20", "21"];
types.value = {
  0: "BOOL",
  1: "BYTE",
  2: "SINT",
  3: "INT",
  4: "DINT",
  5: "USINT",
  6: "UINT",
  7: "UDINT",
  8: "LINT",
  9: "REAL",
  10: "LREAL",
  16: "WSTRING",
  17: "STRING",
  18: "ULINT",
  19: "WORD",
  20: "DWORD",
  21: "LWORD",
  22: "CHAR",
  23: "WCHAR"
};
(() => {
  sfcVm.load();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/FinsModelData.css"></style>
