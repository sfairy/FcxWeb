<template>

<section v-if="isExternal" class="external-controls">
  <div class="external-mode-row">
    <a-radio-group :value="sqlMode?'sql':'table'" size="small" @change="changeMode">
      <a-radio-button value="table">
        {{ $t('customReport.externalDataTable') }}</a-radio-button>
        <a-radio-button value="sql">
          {{ $t('customReport.externalSqlQuery') }}</a-radio-button>
        </a-radio-group>
        <template v-if="sqlMode">
          <span class="sql-hint">
            {{ $t('customReport.externalSqlHint') }}</span>
          </template>
        </div>
        <template v-if="sqlMode">
          <div class="external-control">
            <label>
              {{ $t('customReport.externalSqlLabel') }}</label>
              <a-textarea :value="externalControlsValue.externalSql" :rows="7" :placeholder="$t('customReport.externalSqlPlaceholder')" @input="changeSQL">
              </a-textarea>
            </div>
            <div class="sql-toolbar">
              <a-button size="small" icon="search" :loading="sqlPreviewLoading" @click="runSQLPreview">
                {{ $t('customReport.externalParseFields') }}</a-button>
                <span class="sql-hint">
                  {{ $t('customReport.externalParseFieldsHint') }}</span>
                </div>
                <template v-if="sqlMessage">
                  <div :class="'success'===sqlState?'sql-success':'sql-error'">
                    {{ sqlMessage }}</div>
                  </template>
                </template>
                <template v-else>
                  <div class="external-control-row">
                    <div class="external-control">
                      <label>
                        {{ $t('customReport.externalDataTable') }}</label>
                        <a-select :value="externalControlsValue.externalTable||void 0" :loading="tablesLoading" show-search="" option-filter-prop="children" :placeholder="$t('customReport.externalSelectTable')" @change="changeTable">
                          <template :key="item.name" v-for="item in tables">
                            <a-select-option :value="item.name" >
                              {{ item.label||item.name }}</a-select-option>
                            </template>
                          </a-select>
                        </div>
                        <div class="external-control external-columns">
                          <label>
                            {{ $t('customReport.externalReportFields') }}</label>
                            <a-select :value="externalControlsValue.externalColumns||[]" mode="multiple" :loading="columnsLoading" show-search="" option-filter-prop="children" :max-tag-count="3" :placeholder="$t('customReport.externalSelectColumns')" @change="changeColumns">
                              <template :key="item.name" v-for="item in outputFields">
                                <a-select-option :value="item.name" >
                                  {{ item.label||item.name }}</a-select-option>
                                </template>
                              </a-select>
                            </div>
                          </div>
                          <template v-if="fields.length">
                            <div class="external-control-row mappings-row">
                              <div class="external-control">
                                <label>
                                  {{ $t('customReport.externalTimeColumn') }}</label>
                                  <a-select :value="externalControlsValue.externalTimeColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoTimeFilter')" @change="(event) => { return changeMapping('externalTimeColumn',event); }">
                                    <template :key="'time-'.concat(item.name)" v-for="item in fields">
                                      <a-select-option :value="item.name" >
                                        {{ item.label||item.name }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </div>
                                  <div class="external-control">
                                    <label>
                                      {{ $t('customReport.externalDeviceColumn') }}</label>
                                      <a-select :value="externalControlsValue.externalDeviceColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoDeviceFilter')" @change="(event) => { return changeMapping('externalDeviceColumn',event); }">
                                        <template :key="'device-'.concat(item.name)" v-for="item in fields">
                                          <a-select-option :value="item.name" >
                                            {{ item.label||item.name }}</a-select-option>
                                          </template>
                                        </a-select>
                                      </div>
                                      <div class="external-control">
                                        <label>
                                          {{ $t('customReport.externalDataColumn') }}</label>
                                          <a-select :value="externalControlsValue.externalDataColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoDataFilter')" @change="(event) => { return changeMapping('externalDataColumn',event); }">
                                            <template :key="'data-'.concat(item.name)" v-for="item in fields">
                                              <a-select-option :value="item.name" >
                                                {{ item.label||item.name }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </div>
                                        </div>
                                      </template>
                                      <template v-if="externalControlsValue.externalDeviceColumn||externalControlsValue.externalDataColumn">
                                        <div class="external-control-row values-row">
                                          <template v-if="externalControlsValue.externalDeviceColumn">
                                            <div class="external-control">
                                              <label>
                                                {{ $t('customReport.externalDeviceFilterValue') }}</label>
                                                <a-select :value="externalControlsValue.deviceUuids||[]" mode="multiple" show-search="" option-filter-prop="children" :loading="deviceValuesLoading" :max-tag-count="2" :placeholder="$t('customReport.externalAllDevices')" @change="(event) => { return changeValues('deviceUuids',event); }">
                                                  <template :key="item" v-for="item in deviceValues">
                                                    <a-select-option :value="item" >
                                                      {{ item }}</a-select-option>
                                                    </template>
                                                  </a-select>
                                                </div>
                                              </template>
                                              <template v-if="externalControlsValue.externalDataColumn">
                                                <div class="external-control">
                                                  <label>
                                                    {{ $t('customReport.externalDataFilterValue') }}</label>
                                                    <a-select :value="externalControlsValue.dataUuids||[]" mode="multiple" show-search="" option-filter-prop="children" :loading="dataValuesLoading" :max-tag-count="2" :placeholder="$t('customReport.externalAllDataPoints')" @change="(event) => { return changeValues('dataUuids',event); }">
                                                      <template :key="item" v-for="item in dataValues">
                                                        <a-select-option :value="item" >
                                                          {{ item }}</a-select-option>
                                                        </template>
                                                      </a-select>
                                                    </div>
                                                  </template>
                                                </div>
                                              </template>
                                              <template v-if="!(!tables.length||fields.length||columnsLoading)">
                                                <div class="external-empty">
                                                  {{ $t('customReport.externalNoAvailableColumns') }}</div>
                                                </template>
                                              </template>
                                            </section>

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
import { copyProperties } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "CustomReportExternalControls" });
const __propsDecl = defineProps({
  dataset: {
    type: String,
    default: ""
  },
  externalControlsValue: {
    type: Object,
    default: function (this: DynamicValue) {
      return {};
    }
  }
});
const __emitDecl = defineEmits(["fields", "input"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const dataset = computed(() => __propsDecl["dataset"]);
const externalControlsValue = computed(() => __propsDecl["externalControlsValue"]);
const tables = ref(undefined);
const fields = ref(undefined);
const deviceValues = ref(undefined);
const dataValues = ref(undefined);
const tablesLoading = ref(undefined);
const columnsLoading = ref(undefined);
const deviceValuesLoading = ref(undefined);
const dataValuesLoading = ref(undefined);
const requestGeneration = ref(undefined);
const activeTable = ref(undefined);
const sqlPreviewLoading = ref(undefined);
const sqlState = ref(undefined);
const sqlMessage = ref(undefined);
const isExternal = computed(function () {
  return String(state.dataset || "").startsWith("external:");
});
const sourceUuid = computed(function () {
  return state.isExternal ? state.dataset.slice(9) : "";
});
const outputFields = computed(function () {
  return state.fields.filter(function (entryItem?: DynamicValue) {
    return !entryItem.filterOnly;
  });
});
const sqlMode = computed(function () {
  return state.isExternal && Boolean(state.externalControlsValue.externalSqlMode);
});
function emitValue(entryValue) {
  state.$emit("input", mergeRecords(mergeRecords({}, state.externalControlsValue), entryValue));
}
function loadTables() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, fieldValue, fieldValue2, fieldValue3, fieldValue4;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (state.sourceUuid) {
            prevValue.next = 2;
            break;
          }
          return prevValue.abrupt("return");
        case 2:
          return localValue = ++state.requestGeneration, state.tablesLoading = true, prevValue.prev = 4, prevValue.next = 7, customReportApi.customReportDataSourceTables(state.sourceUuid);
        case 7:
          if (fieldValue = prevValue.sent, (fieldValue2 = fieldValue && fieldValue.data) && Number(fieldValue2.code) === 0) {
            prevValue.next = 11;
            break;
          }
          throw new Error(fieldValue2 && fieldValue2.error ? fieldValue2.error : state.$t("customReport.operationFailed"));
        case 11:
          if (localValue === state.requestGeneration) {
            prevValue.next = 13;
            break;
          }
          return prevValue.abrupt("return");
        case 13:
          if (state.tables = Array.isArray(fieldValue2.tables) ? fieldValue2.tables : [], fieldValue3 = state.tables.find(function (entryItem) {
            return entryItem.name === state.externalControlsValue.externalTable;
          }), fieldValue4 = fieldValue3 ? fieldValue3.name : state.externalControlsValue.externalTable || state.tables[0] && state.tables[0].name || "", state.activeTable = fieldValue4, fieldValue4 !== state.externalControlsValue.externalTable && state.emitValue({
            externalTable: fieldValue4,
            externalColumns: [],
            externalDeviceColumn: "",
            externalDataColumn: "",
            externalTimeColumn: "",
            deviceUuids: [],
            dataUuids: []
          }), !fieldValue4) {
            prevValue.next = 23;
            break;
          }
          return prevValue.next = 21, state.loadColumns(fieldValue4, localValue);
        case 21:
          prevValue.next = 24;
          break;
        case 23:
          state.$emit("fields", []);
        case 24:
          prevValue.next = 29;
          break;
        case 26:
          prevValue.prev = 26;
          prevValue.t0 = prevValue.catch(4);
          localValue === state.requestGeneration && (state.tables = [], state.$emit("fields", []), message.error(prevValue.t0.message || state.$t("customReport.operationFailed")));
        case 29:
          return prevValue.prev = 29, localValue === state.requestGeneration && (state.tablesLoading = false), prevValue.finish(29);
        case 32:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[4, 26, 29, 32]]);
  }))();
}
function changeTable(dataValue) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (state.activeTable = dataValue || "", state.emitValue({
            externalTable: dataValue || "",
            externalColumns: [],
            externalDeviceColumn: "",
            externalDataColumn: "",
            externalTimeColumn: "",
            deviceUuids: [],
            dataUuids: []
          }), state.fields = [], state.deviceValues = [], state.dataValues = [], fieldValue = ++state.requestGeneration, !dataValue) {
            loopCursor.next = 11;
            break;
          }
          return loopCursor.next = 9, state.loadColumns(dataValue, fieldValue);
        case 9:
          loopCursor.next = 12;
          break;
        case 11:
          state.$emit("fields", []);
        case 12:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
function loadColumns(optionValue) {
  var fieldValue = arguments;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6, fieldValue7, fieldValue8, fieldValue9, fieldValue10, fieldValue11, fieldValue12;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return fieldValue = fieldValue.length > 1 && void 0 !== fieldValue[1] ? fieldValue[1] : state.requestGeneration, state.activeTable = optionValue, state.columnsLoading = true, loopCursor.prev = 3, loopCursor.next = 6, customReportApi.customReportDataSourceColumns(state.sourceUuid, optionValue);
        case 6:
          if (fieldValue2 = loopCursor.sent, (fieldValue3 = fieldValue2 && fieldValue2.data) && Number(fieldValue3.code) === 0) {
            loopCursor.next = 10;
            break;
          }
          throw new Error(fieldValue3 && fieldValue3.error ? fieldValue3.error : state.$t("customReport.operationFailed"));
        case 10:
          if (fieldValue === state.requestGeneration) {
            loopCursor.next = 12;
            break;
          }
          return loopCursor.abrupt("return");
        case 12:
          return state.fields = Array.isArray(fieldValue3.columns) ? fieldValue3.columns : [], fieldValue4 = new Set(state.fields.map(function (entryItem) {
            return entryItem.name;
          })), fieldValue5 = (state.externalControlsValue.externalColumns || []).filter(function (entryItem) {
            var findValue = state.fields.find(function (entryItem) {
              return entryItem.name === entryItem;
            });
            return fieldValue4.has(entryItem) && findValue && !findValue.filterOnly;
          }), fieldValue6 = fieldValue5.length ? fieldValue5 : state.outputFields.map(function (entryItem) {
            return entryItem.name;
          }), fieldValue7 = state.fields.find(function (entryItem) {
            return "datetime" === String(entryItem.type).toLowerCase() || /time|date/i.test(entryItem.name);
          }), fieldValue8 = state.fields.find(function (entryItem) {
            return /device|equipment|asset|machine/i.test(entryItem.name);
          }), fieldValue9 = state.fields.find(function (entryItem) {
            return entryItem.filterOnly;
          }) || state.fields.find(function (entryItem) {
            return /point|tag|data/i.test(entryItem.name);
          }), fieldValue10 = fieldValue4.has(state.externalControlsValue.externalTimeColumn) ? state.externalControlsValue.externalTimeColumn : fieldValue7 ? fieldValue7.name : "", fieldValue11 = fieldValue4.has(state.externalControlsValue.externalDeviceColumn) ? state.externalControlsValue.externalDeviceColumn : fieldValue8 ? fieldValue8.name : "", fieldValue12 = fieldValue4.has(state.externalControlsValue.externalDataColumn) ? state.externalControlsValue.externalDataColumn : fieldValue9 ? fieldValue9.name : "", state.emitValue({
            externalColumns: fieldValue6,
            externalTimeColumn: fieldValue10,
            externalDeviceColumn: fieldValue11,
            externalDataColumn: fieldValue12
          }), state.$emit("fields", state.outputFields), loopCursor.next = 26, state.loadFilterValues(fieldValue, {
            table: optionValue,
            deviceColumn: fieldValue11,
            dataColumn: fieldValue12
          });
        case 26:
          loopCursor.next = 31;
          break;
        case 28:
          loopCursor.prev = 28;
          loopCursor.t0 = loopCursor.catch(3);
          fieldValue === state.requestGeneration && (state.fields = [], state.$emit("fields", []), message.error(loopCursor.t0.message || state.$t("customReport.operationFailed")));
        case 31:
          return loopCursor.prev = 31, fieldValue === state.requestGeneration && (state.columnsLoading = false), loopCursor.finish(31);
        case 34:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 28, 31, 34]]);
  }))();
}
function changeColumns(inputValue) {
  state.emitValue({
    externalColumns: inputValue || []
  });
}
function changeMapping(resultValue, selectedValue) {
  var computedValue = copyProperties({}, resultValue, selectedValue || "");
  "externalDeviceColumn" === resultValue && (computedValue.deviceUuids = []);
  "externalDataColumn" === resultValue && (computedValue.dataUuids = []);
  state.emitValue(computedValue);
  state.loadFilterValues(state.requestGeneration, {
    deviceColumn: "externalDeviceColumn" === resultValue ? selectedValue : state.externalControlsValue.externalDeviceColumn,
    dataColumn: "externalDataColumn" === resultValue ? selectedValue : state.externalControlsValue.externalDataColumn
  });
}
function loadFilterValues(cellValue) {
  var fieldValue = arguments;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6, fieldValue7, fieldValue8, fieldValue9, fieldValue10;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue2 = (fieldValue = fieldValue.length > 1 && void 0 !== fieldValue[1] ? fieldValue[1] : {}).table || state.externalControlsValue.externalTable, fieldValue3 = void 0 !== fieldValue.deviceColumn ? fieldValue.deviceColumn : state.externalControlsValue.externalDeviceColumn, fieldValue4 = void 0 !== fieldValue.dataColumn ? fieldValue.dataColumn : state.externalControlsValue.externalDataColumn, fieldValue2) {
            loopCursor.next = 6;
            break;
          }
          return loopCursor.abrupt("return");
        case 6:
          if (fieldValue3 || (state.deviceValues = []), fieldValue4 || (state.dataValues = []), !fieldValue3) {
            loopCursor.next = 24;
            break;
          }
          return state.deviceValuesLoading = true, loopCursor.prev = 10, loopCursor.next = 13, customReportApi.customReportDataSourceValues(state.sourceUuid, fieldValue2, fieldValue3);
        case 13:
          fieldValue5 = loopCursor.sent;
          fieldValue6 = fieldValue5 && fieldValue5.data;
          cellValue === state.requestGeneration && fieldValue3 === state.externalControlsValue.externalDeviceColumn && fieldValue2 === state.externalControlsValue.externalTable && fieldValue6 && Number(fieldValue6.code) === 0 && (fieldValue7 = Array.isArray(state.externalControlsValue.deviceUuids) ? state.externalControlsValue.deviceUuids : [], state.deviceValues = Array.from(new Set(([] as DynamicValue[]).concat(toArray(fieldValue7), toArray(Array.isArray(fieldValue6.values) ? fieldValue6.values : [])))));
          loopCursor.next = 21;
          break;
        case 18:
          loopCursor.prev = 18;
          loopCursor.t0 = loopCursor.catch(10);
          cellValue === state.requestGeneration && (state.deviceValues = []);
        case 21:
          return loopCursor.prev = 21, cellValue === state.requestGeneration && (state.deviceValuesLoading = false), loopCursor.finish(21);
        case 24:
          if (!fieldValue4) {
            loopCursor.next = 40;
            break;
          }
          return state.dataValuesLoading = true, loopCursor.prev = 26, loopCursor.next = 29, customReportApi.customReportDataSourceValues(state.sourceUuid, fieldValue2, fieldValue4);
        case 29:
          fieldValue8 = loopCursor.sent;
          fieldValue9 = fieldValue8 && fieldValue8.data;
          cellValue === state.requestGeneration && fieldValue4 === state.externalControlsValue.externalDataColumn && fieldValue2 === state.externalControlsValue.externalTable && fieldValue9 && Number(fieldValue9.code) === 0 && (fieldValue10 = Array.isArray(state.externalControlsValue.dataUuids) ? state.externalControlsValue.dataUuids : [], state.dataValues = Array.from(new Set(([] as DynamicValue[]).concat(toArray(fieldValue10), toArray(Array.isArray(fieldValue9.values) ? fieldValue9.values : [])))));
          loopCursor.next = 37;
          break;
        case 34:
          loopCursor.prev = 34;
          loopCursor.t1 = loopCursor.catch(26);
          cellValue === state.requestGeneration && (state.dataValues = []);
        case 37:
          return loopCursor.prev = 37, cellValue === state.requestGeneration && (state.dataValuesLoading = false), loopCursor.finish(37);
        case 40:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[10, 18, 21, 24], [26, 34, 37, 40]]);
  }))();
}
function changeValues(rowValue, payloadValue) {
  state.emitValue(copyProperties({}, rowValue, payloadValue || []));
}
function resetSQLState() {
  state.sqlState = "";
  state.sqlMessage = "";
}
function changeMode(event) {
  var computedValue = "sql" === event.target.value;
  if (computedValue !== state.sqlMode) {
    state.requestGeneration += 1;
    state.tablesLoading = false;
    state.columnsLoading = false;
    var stringValue = String(state.externalControlsValue.externalSql || "");
    computedValue ? (state.emitValue({
      externalSqlMode: true,
      externalSql: stringValue,
      externalTable: "",
      externalColumns: [],
      externalTimeColumn: "",
      externalDeviceColumn: "",
      externalDataColumn: "",
      deviceUuids: [],
      dataUuids: []
    }), state.fields = [], state.deviceValues = [], state.dataValues = [], state.tables = [], state.activeTable = "", state.resetSQLState(), state.$emit("fields", [])) : (state.emitValue({
      externalSqlMode: false,
      externalSql: stringValue,
      deviceUuids: [],
      dataUuids: []
    }), state.fields = [], state.deviceValues = [], state.dataValues = [], state.tables = [], state.activeTable = "", state.resetSQLState(), state.loadTables());
  }
}
function changeSQL(eventInfo) {
  state.emitValue({
    externalSql: eventInfo.target.value
  });
  state.resetSQLState();
}
function runSQLPreview() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = String(state.externalControlsValue.externalSql || "").trim()) {
            loopCursor.next = 4;
            break;
          }
          return message.warning(state.$t("customReport.externalSqlRequired")), loopCursor.abrupt("return");
        case 4:
          return state.sqlPreviewLoading = true, loopCursor.prev = 5, loopCursor.next = 8, customReportApi.customReportDataSourceSQLPreview({
            uuid: state.sourceUuid,
            sql: fieldValue,
            deviceUuids: Array.isArray(state.externalControlsValue.deviceUuids) ? state.externalControlsValue.deviceUuids : [],
            dataUuids: Array.isArray(state.externalControlsValue.dataUuids) ? state.externalControlsValue.dataUuids : []
          });
        case 8:
          if (fieldValue2 = loopCursor.sent, (fieldValue3 = fieldValue2 && fieldValue2.data) && Number(fieldValue3.code) === 0) {
            loopCursor.next = 12;
            break;
          }
          throw new Error(fieldValue3 && fieldValue3.error ? fieldValue3.error : state.$t("customReport.externalSqlExecuteFailed"));
        case 12:
          fieldValue4 = Array.isArray(fieldValue3.columns) ? fieldValue3.columns : [];
          fieldValue5 = fieldValue4.map(function (entryItem) {
            return {
              name: entryItem.name,
              label: entryItem.label || entryItem.name,
              type: entryItem.type || "string"
            };
          });
          state.fields = fieldValue5;
          state.$emit("fields", fieldValue5);
          state.sqlState = "success";
          fieldValue6 = Array.isArray(fieldValue3.rows) ? fieldValue3.rows.length : 0;
          state.sqlMessage = state.$t("customReport.externalSqlSuccess", {
            rowCount: fieldValue6,
            fieldCount: fieldValue5.length
          });
          loopCursor.next = 27;
          break;
        case 21:
          loopCursor.prev = 21;
          loopCursor.t0 = loopCursor.catch(5);
          state.fields = [];
          state.$emit("fields", []);
          state.sqlState = "error";
          state.sqlMessage = loopCursor.t0.message || state.$t("customReport.externalSqlExecuteFailed");
        case 27:
          return loopCursor.prev = 27, state.sqlPreviewLoading = false, loopCursor.finish(27);
        case 30:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[5, 21, 27, 30]]);
  }))();
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get dataset() {return dataset.value;},
  get externalControlsValue() {return externalControlsValue.value;},
  get tables() {return tables.value;},
  set tables(v: DynamicValue) {tables.value = v;},
  get fields() {return fields.value;},
  set fields(v: DynamicValue) {fields.value = v;},
  get deviceValues() {return deviceValues.value;},
  set deviceValues(v: DynamicValue) {deviceValues.value = v;},
  get dataValues() {return dataValues.value;},
  set dataValues(v: DynamicValue) {dataValues.value = v;},
  get tablesLoading() {return tablesLoading.value;},
  set tablesLoading(v: DynamicValue) {tablesLoading.value = v;},
  get columnsLoading() {return columnsLoading.value;},
  set columnsLoading(v: DynamicValue) {columnsLoading.value = v;},
  get deviceValuesLoading() {return deviceValuesLoading.value;},
  set deviceValuesLoading(v: DynamicValue) {deviceValuesLoading.value = v;},
  get dataValuesLoading() {return dataValuesLoading.value;},
  set dataValuesLoading(v: DynamicValue) {dataValuesLoading.value = v;},
  get requestGeneration() {return requestGeneration.value;},
  set requestGeneration(v: DynamicValue) {requestGeneration.value = v;},
  get activeTable() {return activeTable.value;},
  set activeTable(v: DynamicValue) {activeTable.value = v;},
  get sqlPreviewLoading() {return sqlPreviewLoading.value;},
  set sqlPreviewLoading(v: DynamicValue) {sqlPreviewLoading.value = v;},
  get sqlState() {return sqlState.value;},
  set sqlState(v: DynamicValue) {sqlState.value = v;},
  get sqlMessage() {return sqlMessage.value;},
  set sqlMessage(v: DynamicValue) {sqlMessage.value = v;},
  get isExternal() {return isExternal.value;},
  get sourceUuid() {return sourceUuid.value;},
  get outputFields() {return outputFields.value;},
  get sqlMode() {return sqlMode.value;},
  emitValue: emitValue,
  loadTables: loadTables,
  changeTable: changeTable,
  loadColumns: loadColumns,
  changeColumns: changeColumns,
  changeMapping: changeMapping,
  loadFilterValues: loadFilterValues,
  changeValues: changeValues,
  resetSQLState: resetSQLState,
  changeMode: changeMode,
  changeSQL: changeSQL,
  runSQLPreview: runSQLPreview
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
tables.value = [];
fields.value = [];
deviceValues.value = [];
dataValues.value = [];
tablesLoading.value = false;
columnsLoading.value = false;
deviceValuesLoading.value = false;
dataValuesLoading.value = false;
requestGeneration.value = 0;
activeTable.value = "";
sqlPreviewLoading.value = false;
sqlState.value = "";
sqlMessage.value = "";
watch(() => __getPath(state, "externalControlsValue.externalTable"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  state.isExternal && !state.sqlMode && newValue && newValue !== state.activeTable && state.loadColumns(newValue, ++state.requestGeneration);
});
watch(() => state["dataset"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  state.requestGeneration += 1;
  state.tables = [];
  state.fields = [];
  state.deviceValues = [];
  state.dataValues = [];
  state.activeTable = "";
  state.tablesLoading = false;
  state.columnsLoading = false;
  state.resetSQLState();
  String(newValue || "").startsWith("external:") && String(oldValue || "").startsWith("external:") && newValue !== oldValue ? (state.emitValue({
    externalTable: "",
    externalColumns: [],
    externalTimeColumn: "",
    externalDeviceColumn: "",
    externalDataColumn: "",
    deviceUuids: [],
    dataUuids: [],
    externalSql: state.externalControlsValue.externalSql || "",
    externalSqlMode: Boolean(state.externalControlsValue.externalSqlMode)
  }), state.externalControlsValue.externalSqlMode ? state.$emit("fields", []) : nextTick(state.loadTables)) : state.isExternal && !state.sqlMode && state.loadTables();
});
onMounted(function () {
  state.isExternal && !state.sqlMode && state.loadTables();
});
onBeforeUnmount(function () {
  state.requestGeneration += 1;
});
defineExpose(state);</script>
<style src="@/styles/components/customreportexternalcontrols.css"></style>
