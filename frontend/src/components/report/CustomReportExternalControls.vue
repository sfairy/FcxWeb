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
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const dataset = __computed(() => __propsDecl["dataset"]);
const externalControlsValue = __computed(() => __propsDecl["externalControlsValue"]);
const tables = __ref(undefined);
const fields = __ref(undefined);
const deviceValues = __ref(undefined);
const dataValues = __ref(undefined);
const tablesLoading = __ref(undefined);
const columnsLoading = __ref(undefined);
const deviceValuesLoading = __ref(undefined);
const dataValuesLoading = __ref(undefined);
const requestGeneration = __ref(undefined);
const activeTable = __ref(undefined);
const sqlPreviewLoading = __ref(undefined);
const sqlState = __ref(undefined);
const sqlMessage = __ref(undefined);
const isExternal = __computed(function () {
  return String(__state.dataset || "").startsWith("external:");
});
const sourceUuid = __computed(function () {
  return __state.isExternal ? __state.dataset.slice(9) : "";
});
const outputFields = __computed(function () {
  return __state.fields.filter(function (entryItem?: DynamicValue) {
    return !entryItem.filterOnly;
  });
});
const sqlMode = __computed(function () {
  return __state.isExternal && Boolean(__state.externalControlsValue.externalSqlMode);
});
function emitValue(entryValue) {
  __state.$emit("input", mergeRecords(mergeRecords({}, __state.externalControlsValue), entryValue));
}
function loadTables() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, currentFieldValueSecondary: DynamicValue, currentFieldValueTertiary: DynamicValue, currentFieldValueQuaternary: DynamicValue, currentFieldValueQuinary: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (componentInstance.sourceUuid) {
            prevValue.next = 2;
            break;
          }
          return prevValue.abrupt("return");
        case 2:
          return localValue = ++componentInstance.requestGeneration, componentInstance.tablesLoading = true, prevValue.prev = 4, prevValue.next = 7, customReportApi.customReportDataSourceTables(componentInstance.sourceUuid);
        case 7:
          if (currentFieldValueSecondary = prevValue.sent, (currentFieldValueTertiary = currentFieldValueSecondary && currentFieldValueSecondary.data) && Number(currentFieldValueTertiary.code) === 0) {
            prevValue.next = 11;
            break;
          }
          throw new Error(currentFieldValueTertiary && currentFieldValueTertiary.error ? currentFieldValueTertiary.error : componentInstance.$t("customReport.operationFailed"));
        case 11:
          if (localValue === componentInstance.requestGeneration) {
            prevValue.next = 13;
            break;
          }
          return prevValue.abrupt("return");
        case 13:
          if (componentInstance.tables = Array.isArray(currentFieldValueTertiary.tables) ? currentFieldValueTertiary.tables : [], currentFieldValueQuaternary = componentInstance.tables.find(function (entryItemSecondary?: DynamicValue) {
            return entryItemSecondary.name === componentInstance.externalControlsValue.externalTable;
          }), currentFieldValueQuinary = currentFieldValueQuaternary ? currentFieldValueQuaternary.name : componentInstance.externalControlsValue.externalTable || componentInstance.tables[0] && componentInstance.tables[0].name || "", componentInstance.activeTable = currentFieldValueQuinary, currentFieldValueQuinary !== componentInstance.externalControlsValue.externalTable && componentInstance.emitValue({
            externalTable: currentFieldValueQuinary,
            externalColumns: [],
            externalDeviceColumn: "",
            externalDataColumn: "",
            externalTimeColumn: "",
            deviceUuids: [],
            dataUuids: []
          }), !currentFieldValueQuinary) {
            prevValue.next = 23;
            break;
          }
          return prevValue.next = 21, componentInstance.loadColumns(currentFieldValueQuinary, localValue);
        case 21:
          prevValue.next = 24;
          break;
        case 23:
          componentInstance.$emit("fields", []);
        case 24:
          prevValue.next = 29;
          break;
        case 26:
          prevValue.prev = 26;
          prevValue.t0 = prevValue.catch(4);
          localValue === componentInstance.requestGeneration && (componentInstance.tables = [], componentInstance.$emit("fields", []), __message.error(prevValue.t0.message || componentInstance.$t("customReport.operationFailed")));
        case 29:
          return prevValue.prev = 29, localValue === componentInstance.requestGeneration && (componentInstance.tablesLoading = false), prevValue.finish(29);
        case 32:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[4, 26, 29, 32]]);
  }))();
}
function changeTable(dataValue) {
  var componentInstanceSecondary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
    var currentFieldValueSenary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstanceSecondary.activeTable = dataValue || "", componentInstanceSecondary.emitValue({
            externalTable: dataValue || "",
            externalColumns: [],
            externalDeviceColumn: "",
            externalDataColumn: "",
            externalTimeColumn: "",
            deviceUuids: [],
            dataUuids: []
          }), componentInstanceSecondary.fields = [], componentInstanceSecondary.deviceValues = [], componentInstanceSecondary.dataValues = [], currentFieldValueSenary = ++componentInstanceSecondary.requestGeneration, !dataValue) {
            loopCursor.next = 11;
            break;
          }
          return loopCursor.next = 9, componentInstanceSecondary.loadColumns(dataValue, currentFieldValueSenary);
        case 9:
          loopCursor.next = 12;
          break;
        case 11:
          componentInstanceSecondary.$emit("fields", []);
        case 12:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueSecondary);
  }))();
}
function loadColumns(optionValue, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentFieldValueSeptenary = arguments,
    componentInstanceTertiary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
    var currentFieldValueOctonary: DynamicValue, currentFieldValueNonary: DynamicValue, currentFieldValueDenary: DynamicValue, currentFieldValueAuxiliary: DynamicValue, currentFieldValueAlternate: DynamicValue, currentFieldValueBackup: DynamicValue, currentFieldValueCached: DynamicValue, currentFieldValueCandidate: DynamicValue, currentFieldValueCaptured: DynamicValue, currentFieldValueCombined: DynamicValue, currentFieldValueCompact: DynamicValue, currentFieldValueComputed: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          return currentFieldValueOctonary = currentFieldValueSeptenary.length > 1 && void 0 !== currentFieldValueSeptenary[1] ? currentFieldValueSeptenary[1] : componentInstanceTertiary.requestGeneration, componentInstanceTertiary.activeTable = optionValue, componentInstanceTertiary.columnsLoading = true, loopCursorSecondary.prev = 3, loopCursorSecondary.next = 6, customReportApi.customReportDataSourceColumns(componentInstanceTertiary.sourceUuid, optionValue);
        case 6:
          if (currentFieldValueNonary = loopCursorSecondary.sent, (currentFieldValueDenary = currentFieldValueNonary && currentFieldValueNonary.data) && Number(currentFieldValueDenary.code) === 0) {
            loopCursorSecondary.next = 10;
            break;
          }
          throw new Error(currentFieldValueDenary && currentFieldValueDenary.error ? currentFieldValueDenary.error : componentInstanceTertiary.$t("customReport.operationFailed"));
        case 10:
          if (currentFieldValueOctonary === componentInstanceTertiary.requestGeneration) {
            loopCursorSecondary.next = 12;
            break;
          }
          return loopCursorSecondary.abrupt("return");
        case 12:
          return componentInstanceTertiary.fields = Array.isArray(currentFieldValueDenary.columns) ? currentFieldValueDenary.columns : [], currentFieldValueAuxiliary = new Set(componentInstanceTertiary.fields.map(function (entryItemTertiary?: DynamicValue) {
            return entryItemTertiary.name;
          })), currentFieldValueAlternate = (componentInstanceTertiary.externalControlsValue.externalColumns || []).filter(function (entryItemQuaternary?: DynamicValue) {
            var findValue = componentInstanceTertiary.fields.find(function (entryItemQuinary?: DynamicValue) {
              return entryItemQuinary.name === entryItemQuaternary;
            });
            return currentFieldValueAuxiliary.has(entryItemQuaternary) && findValue && !findValue.filterOnly;
          }), currentFieldValueBackup = currentFieldValueAlternate.length ? currentFieldValueAlternate : componentInstanceTertiary.outputFields.map(function (entryItemSenary?: DynamicValue) {
            return entryItemSenary.name;
          }), currentFieldValueCached = componentInstanceTertiary.fields.find(function (entryItemSeptenary?: DynamicValue) {
            return "datetime" === String(entryItemSeptenary.type).toLowerCase() || /time|date/i.test(entryItemSeptenary.name);
          }), currentFieldValueCandidate = componentInstanceTertiary.fields.find(function (entryItemOctonary?: DynamicValue) {
            return /device|equipment|asset|machine/i.test(entryItemOctonary.name);
          }), currentFieldValueCaptured = componentInstanceTertiary.fields.find(function (entryItemNonary?: DynamicValue) {
            return entryItemNonary.filterOnly;
          }) || componentInstanceTertiary.fields.find(function (entryItemDenary?: DynamicValue) {
            return /point|tag|data/i.test(entryItemDenary.name);
          }), currentFieldValueCombined = currentFieldValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalTimeColumn) ? componentInstanceTertiary.externalControlsValue.externalTimeColumn : currentFieldValueCached ? currentFieldValueCached.name : "", currentFieldValueCompact = currentFieldValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalDeviceColumn) ? componentInstanceTertiary.externalControlsValue.externalDeviceColumn : currentFieldValueCandidate ? currentFieldValueCandidate.name : "", currentFieldValueComputed = currentFieldValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalDataColumn) ? componentInstanceTertiary.externalControlsValue.externalDataColumn : currentFieldValueCaptured ? currentFieldValueCaptured.name : "", componentInstanceTertiary.emitValue({
            externalColumns: currentFieldValueBackup,
            externalTimeColumn: currentFieldValueCombined,
            externalDeviceColumn: currentFieldValueCompact,
            externalDataColumn: currentFieldValueComputed
          }), componentInstanceTertiary.$emit("fields", componentInstanceTertiary.outputFields), loopCursorSecondary.next = 26, componentInstanceTertiary.loadFilterValues(currentFieldValueOctonary, {
            table: optionValue,
            deviceColumn: currentFieldValueCompact,
            dataColumn: currentFieldValueComputed
          });
        case 26:
          loopCursorSecondary.next = 31;
          break;
        case 28:
          loopCursorSecondary.prev = 28;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(3);
          currentFieldValueOctonary === componentInstanceTertiary.requestGeneration && (componentInstanceTertiary.fields = [], componentInstanceTertiary.$emit("fields", []), __message.error(loopCursorSecondary.t0.message || componentInstanceTertiary.$t("customReport.operationFailed")));
        case 31:
          return loopCursorSecondary.prev = 31, currentFieldValueOctonary === componentInstanceTertiary.requestGeneration && (componentInstanceTertiary.columnsLoading = false), loopCursorSecondary.finish(31);
        case 34:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[3, 28, 31, 34]]);
  }))();
}
function changeColumns(inputValue) {
  __state.emitValue({
    externalColumns: inputValue || []
  });
}
function changeMapping(resultValue, selectedValue) {
  var computedValue = copyProperties({}, resultValue, selectedValue || "");
  "externalDeviceColumn" === resultValue && (computedValue.deviceUuids = []);
  "externalDataColumn" === resultValue && (computedValue.dataUuids = []);
  __state.emitValue(computedValue);
  __state.loadFilterValues(__state.requestGeneration, {
    deviceColumn: "externalDeviceColumn" === resultValue ? selectedValue : __state.externalControlsValue.externalDeviceColumn,
    dataColumn: "externalDataColumn" === resultValue ? selectedValue : __state.externalControlsValue.externalDataColumn
  });
}
function loadFilterValues(cellValue, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentFieldValueContextual = arguments,
    componentInstanceQuaternary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueQuaternary() {
    var currentFieldValueCurrent: DynamicValue, currentFieldValueDerived: DynamicValue, currentFieldValueDetailed: DynamicValue, currentFieldValueEffective: DynamicValue, currentFieldValueExpanded: DynamicValue, currentFieldValueExtended: DynamicValue, currentFieldValueFallback: DynamicValue, currentFieldValueFiltered: DynamicValue, currentFieldValueGrouped: DynamicValue, currentFieldValueHandled: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorTertiary?: DynamicValue) {
      for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
        case 0:
          if (currentFieldValueDerived = (currentFieldValueCurrent = currentFieldValueContextual.length > 1 && void 0 !== currentFieldValueContextual[1] ? currentFieldValueContextual[1] : {}).table || componentInstanceQuaternary.externalControlsValue.externalTable, currentFieldValueDetailed = void 0 !== currentFieldValueCurrent.deviceColumn ? currentFieldValueCurrent.deviceColumn : componentInstanceQuaternary.externalControlsValue.externalDeviceColumn, currentFieldValueEffective = void 0 !== currentFieldValueCurrent.dataColumn ? currentFieldValueCurrent.dataColumn : componentInstanceQuaternary.externalControlsValue.externalDataColumn, currentFieldValueDerived) {
            loopCursorTertiary.next = 6;
            break;
          }
          return loopCursorTertiary.abrupt("return");
        case 6:
          if (currentFieldValueDetailed || (componentInstanceQuaternary.deviceValues = []), currentFieldValueEffective || (componentInstanceQuaternary.dataValues = []), !currentFieldValueDetailed) {
            loopCursorTertiary.next = 24;
            break;
          }
          return componentInstanceQuaternary.deviceValuesLoading = true, loopCursorTertiary.prev = 10, loopCursorTertiary.next = 13, customReportApi.customReportDataSourceValues(componentInstanceQuaternary.sourceUuid, currentFieldValueDerived, currentFieldValueDetailed);
        case 13:
          currentFieldValueExpanded = loopCursorTertiary.sent;
          currentFieldValueExtended = currentFieldValueExpanded && currentFieldValueExpanded.data;
          cellValue === componentInstanceQuaternary.requestGeneration && currentFieldValueDetailed === componentInstanceQuaternary.externalControlsValue.externalDeviceColumn && currentFieldValueDerived === componentInstanceQuaternary.externalControlsValue.externalTable && currentFieldValueExtended && Number(currentFieldValueExtended.code) === 0 && (currentFieldValueFallback = Array.isArray(componentInstanceQuaternary.externalControlsValue.deviceUuids) ? componentInstanceQuaternary.externalControlsValue.deviceUuids : [], componentInstanceQuaternary.deviceValues = Array.from(new Set(([] as DynamicValue[]).concat(toArray(currentFieldValueFallback), toArray(Array.isArray(currentFieldValueExtended.values) ? currentFieldValueExtended.values : [])))));
          loopCursorTertiary.next = 21;
          break;
        case 18:
          loopCursorTertiary.prev = 18;
          loopCursorTertiary.t0 = loopCursorTertiary.catch(10);
          cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.deviceValues = []);
        case 21:
          return loopCursorTertiary.prev = 21, cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.deviceValuesLoading = false), loopCursorTertiary.finish(21);
        case 24:
          if (!currentFieldValueEffective) {
            loopCursorTertiary.next = 40;
            break;
          }
          return componentInstanceQuaternary.dataValuesLoading = true, loopCursorTertiary.prev = 26, loopCursorTertiary.next = 29, customReportApi.customReportDataSourceValues(componentInstanceQuaternary.sourceUuid, currentFieldValueDerived, currentFieldValueEffective);
        case 29:
          currentFieldValueFiltered = loopCursorTertiary.sent;
          currentFieldValueGrouped = currentFieldValueFiltered && currentFieldValueFiltered.data;
          cellValue === componentInstanceQuaternary.requestGeneration && currentFieldValueEffective === componentInstanceQuaternary.externalControlsValue.externalDataColumn && currentFieldValueDerived === componentInstanceQuaternary.externalControlsValue.externalTable && currentFieldValueGrouped && Number(currentFieldValueGrouped.code) === 0 && (currentFieldValueHandled = Array.isArray(componentInstanceQuaternary.externalControlsValue.dataUuids) ? componentInstanceQuaternary.externalControlsValue.dataUuids : [], componentInstanceQuaternary.dataValues = Array.from(new Set(([] as DynamicValue[]).concat(toArray(currentFieldValueHandled), toArray(Array.isArray(currentFieldValueGrouped.values) ? currentFieldValueGrouped.values : [])))));
          loopCursorTertiary.next = 37;
          break;
        case 34:
          loopCursorTertiary.prev = 34;
          loopCursorTertiary.t1 = loopCursorTertiary.catch(26);
          cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.dataValues = []);
        case 37:
          return loopCursorTertiary.prev = 37, cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.dataValuesLoading = false), loopCursorTertiary.finish(37);
        case 40:
        case "end":
          return loopCursorTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[10, 18, 21, 24], [26, 34, 37, 40]]);
  }))();
}
function changeValues(rowValue, payloadValue) {
  __state.emitValue(copyProperties({}, rowValue, payloadValue || []));
}
function resetSQLState() {
  __state.sqlState = "";
  __state.sqlMessage = "";
}
function changeMode(event) {
  var computedValueSecondary = "sql" === event.target.value;
  if (computedValueSecondary !== __state.sqlMode) {
    __state.requestGeneration += 1;
    __state.tablesLoading = false;
    __state.columnsLoading = false;
    var stringValue = String(__state.externalControlsValue.externalSql || "");
    computedValueSecondary ? (__state.emitValue({
      externalSqlMode: true,
      externalSql: stringValue,
      externalTable: "",
      externalColumns: [],
      externalTimeColumn: "",
      externalDeviceColumn: "",
      externalDataColumn: "",
      deviceUuids: [],
      dataUuids: []
    }), __state.fields = [], __state.deviceValues = [], __state.dataValues = [], __state.tables = [], __state.activeTable = "", __state.resetSQLState(), __state.$emit("fields", [])) : (__state.emitValue({
      externalSqlMode: false,
      externalSql: stringValue,
      deviceUuids: [],
      dataUuids: []
    }), __state.fields = [], __state.deviceValues = [], __state.dataValues = [], __state.tables = [], __state.activeTable = "", __state.resetSQLState(), __state.loadTables());
  }
}
function changeSQL(eventInfo) {
  __state.emitValue({
    externalSql: eventInfo.target.value
  });
  __state.resetSQLState();
}
function runSQLPreview() {
  var componentInstanceQuinary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueQuinary() {
    var currentFieldValueIncoming: DynamicValue, currentFieldValueIndexed: DynamicValue, currentFieldValueJoined: DynamicValue, currentFieldValueKeyed: DynamicValue, currentFieldValueLinked: DynamicValue, currentFieldValueLocal: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorQuaternary?: DynamicValue) {
      for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
        case 0:
          if (currentFieldValueIncoming = String(componentInstanceQuinary.externalControlsValue.externalSql || "").trim()) {
            loopCursorQuaternary.next = 4;
            break;
          }
          return __message.warning(componentInstanceQuinary.$t("customReport.externalSqlRequired")), loopCursorQuaternary.abrupt("return");
        case 4:
          return componentInstanceQuinary.sqlPreviewLoading = true, loopCursorQuaternary.prev = 5, loopCursorQuaternary.next = 8, customReportApi.customReportDataSourceSQLPreview({
            uuid: componentInstanceQuinary.sourceUuid,
            sql: currentFieldValueIncoming,
            deviceUuids: Array.isArray(componentInstanceQuinary.externalControlsValue.deviceUuids) ? componentInstanceQuinary.externalControlsValue.deviceUuids : [],
            dataUuids: Array.isArray(componentInstanceQuinary.externalControlsValue.dataUuids) ? componentInstanceQuinary.externalControlsValue.dataUuids : []
          });
        case 8:
          if (currentFieldValueIndexed = loopCursorQuaternary.sent, (currentFieldValueJoined = currentFieldValueIndexed && currentFieldValueIndexed.data) && Number(currentFieldValueJoined.code) === 0) {
            loopCursorQuaternary.next = 12;
            break;
          }
          throw new Error(currentFieldValueJoined && currentFieldValueJoined.error ? currentFieldValueJoined.error : componentInstanceQuinary.$t("customReport.externalSqlExecuteFailed"));
        case 12:
          currentFieldValueKeyed = Array.isArray(currentFieldValueJoined.columns) ? currentFieldValueJoined.columns : [];
          currentFieldValueLinked = currentFieldValueKeyed.map(function (entryItemAuxiliary?: DynamicValue) {
            return {
              name: entryItemAuxiliary.name,
              label: entryItemAuxiliary.label || entryItemAuxiliary.name,
              type: entryItemAuxiliary.type || "string"
            };
          });
          componentInstanceQuinary.fields = currentFieldValueLinked;
          componentInstanceQuinary.$emit("fields", currentFieldValueLinked);
          componentInstanceQuinary.sqlState = "success";
          currentFieldValueLocal = Array.isArray(currentFieldValueJoined.rows) ? currentFieldValueJoined.rows.length : 0;
          componentInstanceQuinary.sqlMessage = componentInstanceQuinary.$t("customReport.externalSqlSuccess", {
            rowCount: currentFieldValueLocal,
            fieldCount: currentFieldValueLinked.length
          });
          loopCursorQuaternary.next = 27;
          break;
        case 21:
          loopCursorQuaternary.prev = 21;
          loopCursorQuaternary.t0 = loopCursorQuaternary.catch(5);
          componentInstanceQuinary.fields = [];
          componentInstanceQuinary.$emit("fields", []);
          componentInstanceQuinary.sqlState = "error";
          componentInstanceQuinary.sqlMessage = loopCursorQuaternary.t0.message || componentInstanceQuinary.$t("customReport.externalSqlExecuteFailed");
        case 27:
          return loopCursorQuaternary.prev = 27, componentInstanceQuinary.sqlPreviewLoading = false, loopCursorQuaternary.finish(27);
        case 30:
        case "end":
          return loopCursorQuaternary.stop();
      }
    }, resolveValueQuinary, null, [[5, 21, 27, 30]]);
  }))();
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
__watch(() => __getPath(__state, "externalControlsValue.externalTable"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  __state.isExternal && !__state.sqlMode && itemValue && itemValue !== __state.activeTable && __state.loadColumns(itemValue, ++__state.requestGeneration);
});
__watch(() => __state["dataset"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  __state.requestGeneration += 1;
  __state.tables = [];
  __state.fields = [];
  __state.deviceValues = [];
  __state.dataValues = [];
  __state.activeTable = "";
  __state.tablesLoading = false;
  __state.columnsLoading = false;
  __state.resetSQLState();
  String(fieldValue || "").startsWith("external:") && String(currentFieldValue || "").startsWith("external:") && fieldValue !== currentFieldValue ? (__state.emitValue({
    externalTable: "",
    externalColumns: [],
    externalTimeColumn: "",
    externalDeviceColumn: "",
    externalDataColumn: "",
    deviceUuids: [],
    dataUuids: [],
    externalSql: __state.externalControlsValue.externalSql || "",
    externalSqlMode: Boolean(__state.externalControlsValue.externalSqlMode)
  }), __state.externalControlsValue.externalSqlMode ? __state.$emit("fields", []) : __nextTick(__state.loadTables)) : __state.isExternal && !__state.sqlMode && __state.loadTables();
});
__onMounted(function () {
  __state.isExternal && !__state.sqlMode && __state.loadTables();
});
__onBeforeUnmount(function () {
  __state.requestGeneration += 1;
});
defineExpose(__state);</script>
<style>
/* 反编译自原项目编译样式 chunk-113db975.css */
.report-query-controls {
  display: grid;
  width: 100%;
  max-width: 100%;
  gap: 10px 12px;
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: start;
  min-width: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.report-query-controls.is-standard-dataset {
  grid-template-columns: repeat(12, minmax(0, 1fr));
}
.report-query-controls.is-other-dataset {
  grid-template-columns: minmax(280px, 1fr) 112px;
}
.query-control {
  display: grid;
  min-width: 0;
  grid-template-rows: 18px 32px;
  -ms-flex-line-pack: start;
  align-content: start;
  align-self: start;
}
.query-control label {
  display: block;
  height: 18px;
  margin: 0 0 2px;
  overflow: hidden;
  color: #5b6a73;
  font-size: 12px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.query-control .ant-calendar-picker,
.query-control .ant-input-number,
.query-control .ant-select,
.query-control .ant-time-picker {
  width: 100%;
  min-width: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  display: block;
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  -ms-flex-item-align: start;
  align-self: start;
}
.query-control .ant-select-selection {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.query-control .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.query-control .ant-select-selection--multiple {
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  overflow: hidden;
  padding: 1px 26px 1px 4px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.query-control .ant-select-selection__rendered {
  line-height: 30px;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 28px;
  max-height: 28px;
  margin-right: 4px;
  margin-left: 0;
  overflow: hidden;
  line-height: 28px;
  white-space: nowrap;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered > ul {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  height: 28px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  overflow: hidden;
  white-space: nowrap;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered > ul > li {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
}
.query-control .ant-select-selection--multiple .ant-select-selection__choice {
  height: 24px;
  max-width: 180px;
  margin: 2px 4px 0 0;
  overflow: hidden;
  line-height: 22px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.query-device .ant-select-selection--multiple .ant-select-selection__choice {
  max-width: min(240px, calc(100% - 58px));
}
.query-control .ant-calendar-picker-input,
.query-control .ant-time-picker-input {
  height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.query-control .ant-input-number-input {
  height: 30px !important;
  line-height: 30px;
}
.period-controls {
  display: grid;
  grid-template-columns: minmax(84px, 0.72fr) minmax(128px, 1.28fr) minmax(100px, 0.9fr);
  gap: 8px;
  min-width: 0;
}
.period-controls > * {
  min-width: 0;
}
.query-device {
  grid-column: span 4;
}
.query-data {
  grid-column: span 8;
}
.query-range {
  grid-column: span 8;
  grid-template-rows: 18px auto;
}
.query-limit,
.query-sampling {
  grid-column: span 2;
  width: auto;
  max-width: none;
}
.query-limit .ant-input-number {
  width: 100% !important;
}
@media (max-width: 1040px) {
  .report-query-controls.is-other-dataset,
  .report-query-controls.is-standard-dataset {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .query-data,
  .query-device,
  .query-limit,
  .query-range,
  .query-sampling {
    grid-column: span 1;
  }
  .query-limit .ant-input-number {
    width: 100% !important;
  }
  .period-controls {
    grid-template-columns: minmax(78px, 0.7fr) minmax(120px, 1.3fr);
  }
}
@media (max-width: 560px) {
  .report-query-controls.is-other-dataset,
  .report-query-controls.is-standard-dataset {
    grid-template-columns: minmax(0, 1fr);
  }
}
.external-controls {
  display: grid;
  gap: 10px;
  margin-top: 12px;
  padding: 12px 0 0;
  background: transparent;
  border: 0;
  border-top: 1px dashed #dde6e9;
  border-radius: 0;
}
.external-mode-row {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.external-mode-row,
.sql-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.sql-hint {
  color: #8a949c;
  font-size: 12px;
}
.sql-success {
  color: #2f855a;
  font-size: 12px;
}
.sql-error {
  color: #c53030;
  font-size: 12px;
}
.external-control textarea.ant-input {
  font-family: Consolas, Monaco, monospace;
  font-size: 12px;
}
.external-control-row {
  display: grid;
  grid-template-columns: minmax(150px, 0.8fr) minmax(240px, 1.7fr);
  gap: 12px;
  min-width: 0;
}
.mappings-row,
.values-row {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.values-row {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.external-control {
  min-width: 0;
}
.external-control label {
  display: block;
  height: 18px;
  margin-bottom: 2px;
  overflow: hidden;
  color: #5b6a73;
  font-size: 12px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-control .ant-select {
  width: 100%;
}
.external-control .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.external-control .ant-select-selection--multiple {
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  overflow: hidden;
  padding: 1px 24px 1px 4px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.external-control .ant-select-selection__rendered {
  line-height: 30px;
}
.external-control .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 30px;
  max-height: 30px;
  margin-right: 4px;
  margin-left: 0;
  overflow: hidden;
  line-height: 30px;
  white-space: nowrap;
}
.external-control .ant-select-selection--multiple .ant-select-selection__rendered > ul {
  height: 30px;
  overflow: hidden;
  white-space: nowrap;
}
.external-control .ant-select-selection__choice {
  max-width: 112px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-control .ant-select-selection__choice__content {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-empty {
  color: #8a949c;
  font-size: 12px;
}
@media (max-width: 760px) {
  .external-control-row,
  .mappings-row,
  .values-row {
    grid-template-columns: 1fr;
  }
}
</style>
