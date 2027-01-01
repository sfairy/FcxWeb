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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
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
  return String(sfcVm.dataset || "").startsWith("external:");
});
const sourceUuid = __computed(function () {
  return sfcVm.isExternal ? sfcVm.dataset.slice(9) : "";
});
const outputFields = __computed(function () {
  return sfcVm.fields.filter(function (entryItem?: DynamicValue) {
    return !entryItem.filterOnly;
  });
});
const sqlMode = __computed(function () {
  return sfcVm.isExternal && Boolean(sfcVm.externalControlsValue.externalSqlMode);
});
function emitValue(entryValue) {
  sfcVm.$emit("input", mergeRecords(mergeRecords({}, sfcVm.externalControlsValue), entryValue));
}
function loadTables() {
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, currentValueSecondary: DynamicValue, currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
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
          if (currentValueSecondary = prevValue.sent, (currentValueTertiary = currentValueSecondary && currentValueSecondary.data) && Number(currentValueTertiary.code) === 0) {
            prevValue.next = 11;
            break;
          }
          throw new Error(currentValueTertiary && currentValueTertiary.error ? currentValueTertiary.error : componentInstance.$t("customReport.operationFailed"));
        case 11:
          if (localValue === componentInstance.requestGeneration) {
            prevValue.next = 13;
            break;
          }
          return prevValue.abrupt("return");
        case 13:
          if (componentInstance.tables = Array.isArray(currentValueTertiary.tables) ? currentValueTertiary.tables : [], currentValueQuaternary = componentInstance.tables.find(function (entryItemSecondary?: DynamicValue) {
            return entryItemSecondary.name === componentInstance.externalControlsValue.externalTable;
          }), currentValueQuinary = currentValueQuaternary ? currentValueQuaternary.name : componentInstance.externalControlsValue.externalTable || componentInstance.tables[0] && componentInstance.tables[0].name || "", componentInstance.activeTable = currentValueQuinary, currentValueQuinary !== componentInstance.externalControlsValue.externalTable && componentInstance.emitValue({
            externalTable: currentValueQuinary,
            externalColumns: [],
            externalDeviceColumn: "",
            externalDataColumn: "",
            externalTimeColumn: "",
            deviceUuids: [],
            dataUuids: []
          }), !currentValueQuinary) {
            prevValue.next = 23;
            break;
          }
          return prevValue.next = 21, componentInstance.loadColumns(currentValueQuinary, localValue);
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
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValueSenary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          if (componentInstanceSecondary.activeTable = dataValue || "", componentInstanceSecondary.emitValue({
            externalTable: dataValue || "",
            externalColumns: [],
            externalDeviceColumn: "",
            externalDataColumn: "",
            externalTimeColumn: "",
            deviceUuids: [],
            dataUuids: []
          }), componentInstanceSecondary.fields = [], componentInstanceSecondary.deviceValues = [], componentInstanceSecondary.dataValues = [], currentValueSenary = ++componentInstanceSecondary.requestGeneration, !dataValue) {
            iteratorState.next = 11;
            break;
          }
          return iteratorState.next = 9, componentInstanceSecondary.loadColumns(dataValue, currentValueSenary);
        case 9:
          iteratorState.next = 12;
          break;
        case 11:
          componentInstanceSecondary.$emit("fields", []);
        case 12:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary);
  }))();
}
function loadColumns(optionValue, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentValueSeptenary = arguments,
    componentInstanceTertiary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueTertiary() {
    var currentValueOctonary: DynamicValue, currentValueNonary: DynamicValue, currentValueDenary: DynamicValue, currentValueAuxiliary: DynamicValue, currentValueAlternate: DynamicValue, currentValueBackup: DynamicValue, currentValueCached: DynamicValue, currentValueCandidate: DynamicValue, currentValueCaptured: DynamicValue, currentValueCombined: DynamicValue, currentValueCompact: DynamicValue, currentValueComputed: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return currentValueOctonary = currentValueSeptenary.length > 1 && void 0 !== currentValueSeptenary[1] ? currentValueSeptenary[1] : componentInstanceTertiary.requestGeneration, componentInstanceTertiary.activeTable = optionValue, componentInstanceTertiary.columnsLoading = true, iteratorStateSecondary.prev = 3, iteratorStateSecondary.next = 6, customReportApi.customReportDataSourceColumns(componentInstanceTertiary.sourceUuid, optionValue);
        case 6:
          if (currentValueNonary = iteratorStateSecondary.sent, (currentValueDenary = currentValueNonary && currentValueNonary.data) && Number(currentValueDenary.code) === 0) {
            iteratorStateSecondary.next = 10;
            break;
          }
          throw new Error(currentValueDenary && currentValueDenary.error ? currentValueDenary.error : componentInstanceTertiary.$t("customReport.operationFailed"));
        case 10:
          if (currentValueOctonary === componentInstanceTertiary.requestGeneration) {
            iteratorStateSecondary.next = 12;
            break;
          }
          return iteratorStateSecondary.abrupt("return");
        case 12:
          return componentInstanceTertiary.fields = Array.isArray(currentValueDenary.columns) ? currentValueDenary.columns : [], currentValueAuxiliary = new Set(componentInstanceTertiary.fields.map(function (entryItemTertiary?: DynamicValue) {
            return entryItemTertiary.name;
          })), currentValueAlternate = (componentInstanceTertiary.externalControlsValue.externalColumns || []).filter(function (entryItemQuaternary?: DynamicValue) {
            var findValue = componentInstanceTertiary.fields.find(function (entryItemQuinary?: DynamicValue) {
              return entryItemQuinary.name === entryItemQuaternary;
            });
            return currentValueAuxiliary.has(entryItemQuaternary) && findValue && !findValue.filterOnly;
          }), currentValueBackup = currentValueAlternate.length ? currentValueAlternate : componentInstanceTertiary.outputFields.map(function (entryItemSenary?: DynamicValue) {
            return entryItemSenary.name;
          }), currentValueCached = componentInstanceTertiary.fields.find(function (entryItemSeptenary?: DynamicValue) {
            return "datetime" === String(entryItemSeptenary.type).toLowerCase() || /time|date/i.test(entryItemSeptenary.name);
          }), currentValueCandidate = componentInstanceTertiary.fields.find(function (entryItemOctonary?: DynamicValue) {
            return /device|equipment|asset|machine/i.test(entryItemOctonary.name);
          }), currentValueCaptured = componentInstanceTertiary.fields.find(function (entryItemNonary?: DynamicValue) {
            return entryItemNonary.filterOnly;
          }) || componentInstanceTertiary.fields.find(function (entryItemDenary?: DynamicValue) {
            return /point|tag|data/i.test(entryItemDenary.name);
          }), currentValueCombined = currentValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalTimeColumn) ? componentInstanceTertiary.externalControlsValue.externalTimeColumn : currentValueCached ? currentValueCached.name : "", currentValueCompact = currentValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalDeviceColumn) ? componentInstanceTertiary.externalControlsValue.externalDeviceColumn : currentValueCandidate ? currentValueCandidate.name : "", currentValueComputed = currentValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalDataColumn) ? componentInstanceTertiary.externalControlsValue.externalDataColumn : currentValueCaptured ? currentValueCaptured.name : "", componentInstanceTertiary.emitValue({
            externalColumns: currentValueBackup,
            externalTimeColumn: currentValueCombined,
            externalDeviceColumn: currentValueCompact,
            externalDataColumn: currentValueComputed
          }), componentInstanceTertiary.$emit("fields", componentInstanceTertiary.outputFields), iteratorStateSecondary.next = 26, componentInstanceTertiary.loadFilterValues(currentValueOctonary, {
            table: optionValue,
            deviceColumn: currentValueCompact,
            dataColumn: currentValueComputed
          });
        case 26:
          iteratorStateSecondary.next = 31;
          break;
        case 28:
          iteratorStateSecondary.prev = 28;
          iteratorStateSecondary.t0 = iteratorStateSecondary.catch(3);
          currentValueOctonary === componentInstanceTertiary.requestGeneration && (componentInstanceTertiary.fields = [], componentInstanceTertiary.$emit("fields", []), __message.error(iteratorStateSecondary.t0.message || componentInstanceTertiary.$t("customReport.operationFailed")));
        case 31:
          return iteratorStateSecondary.prev = 31, currentValueOctonary === componentInstanceTertiary.requestGeneration && (componentInstanceTertiary.columnsLoading = false), iteratorStateSecondary.finish(31);
        case 34:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary, null, [[3, 28, 31, 34]]);
  }))();
}
function changeColumns(inputValue) {
  sfcVm.emitValue({
    externalColumns: inputValue || []
  });
}
function changeMapping(resultValue, selectedValue) {
  var computedValue = copyProperties({}, resultValue, selectedValue || "");
  "externalDeviceColumn" === resultValue && (computedValue.deviceUuids = []);
  "externalDataColumn" === resultValue && (computedValue.dataUuids = []);
  sfcVm.emitValue(computedValue);
  sfcVm.loadFilterValues(sfcVm.requestGeneration, {
    deviceColumn: "externalDeviceColumn" === resultValue ? selectedValue : sfcVm.externalControlsValue.externalDeviceColumn,
    dataColumn: "externalDataColumn" === resultValue ? selectedValue : sfcVm.externalControlsValue.externalDataColumn
  });
}
function loadFilterValues(cellValue, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentValueContextual = arguments,
    componentInstanceQuaternary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary() {
    var currentValueCurrent: DynamicValue, currentValueDerived: DynamicValue, currentValueDetailed: DynamicValue, currentValueEffective: DynamicValue, currentValueExpanded: DynamicValue, currentValueExtended: DynamicValue, currentValueFallback: DynamicValue, currentValueFiltered: DynamicValue, currentValueGrouped: DynamicValue, currentValueHandled: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          if (currentValueDerived = (currentValueCurrent = currentValueContextual.length > 1 && void 0 !== currentValueContextual[1] ? currentValueContextual[1] : {}).table || componentInstanceQuaternary.externalControlsValue.externalTable, currentValueDetailed = void 0 !== currentValueCurrent.deviceColumn ? currentValueCurrent.deviceColumn : componentInstanceQuaternary.externalControlsValue.externalDeviceColumn, currentValueEffective = void 0 !== currentValueCurrent.dataColumn ? currentValueCurrent.dataColumn : componentInstanceQuaternary.externalControlsValue.externalDataColumn, currentValueDerived) {
            iteratorStateTertiary.next = 6;
            break;
          }
          return iteratorStateTertiary.abrupt("return");
        case 6:
          if (currentValueDetailed || (componentInstanceQuaternary.deviceValues = []), currentValueEffective || (componentInstanceQuaternary.dataValues = []), !currentValueDetailed) {
            iteratorStateTertiary.next = 24;
            break;
          }
          return componentInstanceQuaternary.deviceValuesLoading = true, iteratorStateTertiary.prev = 10, iteratorStateTertiary.next = 13, customReportApi.customReportDataSourceValues(componentInstanceQuaternary.sourceUuid, currentValueDerived, currentValueDetailed);
        case 13:
          currentValueExpanded = iteratorStateTertiary.sent;
          currentValueExtended = currentValueExpanded && currentValueExpanded.data;
          cellValue === componentInstanceQuaternary.requestGeneration && currentValueDetailed === componentInstanceQuaternary.externalControlsValue.externalDeviceColumn && currentValueDerived === componentInstanceQuaternary.externalControlsValue.externalTable && currentValueExtended && Number(currentValueExtended.code) === 0 && (currentValueFallback = Array.isArray(componentInstanceQuaternary.externalControlsValue.deviceUuids) ? componentInstanceQuaternary.externalControlsValue.deviceUuids : [], componentInstanceQuaternary.deviceValues = Array.from(new Set(([] as DynamicValue[]).concat(toArray(currentValueFallback), toArray(Array.isArray(currentValueExtended.values) ? currentValueExtended.values : [])))));
          iteratorStateTertiary.next = 21;
          break;
        case 18:
          iteratorStateTertiary.prev = 18;
          iteratorStateTertiary.t0 = iteratorStateTertiary.catch(10);
          cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.deviceValues = []);
        case 21:
          return iteratorStateTertiary.prev = 21, cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.deviceValuesLoading = false), iteratorStateTertiary.finish(21);
        case 24:
          if (!currentValueEffective) {
            iteratorStateTertiary.next = 40;
            break;
          }
          return componentInstanceQuaternary.dataValuesLoading = true, iteratorStateTertiary.prev = 26, iteratorStateTertiary.next = 29, customReportApi.customReportDataSourceValues(componentInstanceQuaternary.sourceUuid, currentValueDerived, currentValueEffective);
        case 29:
          currentValueFiltered = iteratorStateTertiary.sent;
          currentValueGrouped = currentValueFiltered && currentValueFiltered.data;
          cellValue === componentInstanceQuaternary.requestGeneration && currentValueEffective === componentInstanceQuaternary.externalControlsValue.externalDataColumn && currentValueDerived === componentInstanceQuaternary.externalControlsValue.externalTable && currentValueGrouped && Number(currentValueGrouped.code) === 0 && (currentValueHandled = Array.isArray(componentInstanceQuaternary.externalControlsValue.dataUuids) ? componentInstanceQuaternary.externalControlsValue.dataUuids : [], componentInstanceQuaternary.dataValues = Array.from(new Set(([] as DynamicValue[]).concat(toArray(currentValueHandled), toArray(Array.isArray(currentValueGrouped.values) ? currentValueGrouped.values : [])))));
          iteratorStateTertiary.next = 37;
          break;
        case 34:
          iteratorStateTertiary.prev = 34;
          iteratorStateTertiary.t1 = iteratorStateTertiary.catch(26);
          cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.dataValues = []);
        case 37:
          return iteratorStateTertiary.prev = 37, cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.dataValuesLoading = false), iteratorStateTertiary.finish(37);
        case 40:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[10, 18, 21, 24], [26, 34, 37, 40]]);
  }))();
}
function changeValues(rowValue, payloadValue) {
  sfcVm.emitValue(copyProperties({}, rowValue, payloadValue || []));
}
function resetSQLState() {
  sfcVm.sqlState = "";
  sfcVm.sqlMessage = "";
}
function changeMode(event) {
  var computedValueSecondary = "sql" === event.target.value;
  if (computedValueSecondary !== sfcVm.sqlMode) {
    sfcVm.requestGeneration += 1;
    sfcVm.tablesLoading = false;
    sfcVm.columnsLoading = false;
    var stringValue = String(sfcVm.externalControlsValue.externalSql || "");
    computedValueSecondary ? (sfcVm.emitValue({
      externalSqlMode: true,
      externalSql: stringValue,
      externalTable: "",
      externalColumns: [],
      externalTimeColumn: "",
      externalDeviceColumn: "",
      externalDataColumn: "",
      deviceUuids: [],
      dataUuids: []
    }), sfcVm.fields = [], sfcVm.deviceValues = [], sfcVm.dataValues = [], sfcVm.tables = [], sfcVm.activeTable = "", sfcVm.resetSQLState(), sfcVm.$emit("fields", [])) : (sfcVm.emitValue({
      externalSqlMode: false,
      externalSql: stringValue,
      deviceUuids: [],
      dataUuids: []
    }), sfcVm.fields = [], sfcVm.deviceValues = [], sfcVm.dataValues = [], sfcVm.tables = [], sfcVm.activeTable = "", sfcVm.resetSQLState(), sfcVm.loadTables());
  }
}
function changeSQL(eventInfo) {
  sfcVm.emitValue({
    externalSql: eventInfo.target.value
  });
  sfcVm.resetSQLState();
}
function runSQLPreview() {
  var componentInstanceQuinary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuinary() {
    var currentValueIncoming: DynamicValue, currentValueIndexed: DynamicValue, currentValueJoined: DynamicValue, currentValueKeyed: DynamicValue, currentValueLinked: DynamicValue, currentValueLocal: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          if (currentValueIncoming = String(componentInstanceQuinary.externalControlsValue.externalSql || "").trim()) {
            iteratorStateQuaternary.next = 4;
            break;
          }
          return __message.warning(componentInstanceQuinary.$t("customReport.externalSqlRequired")), iteratorStateQuaternary.abrupt("return");
        case 4:
          return componentInstanceQuinary.sqlPreviewLoading = true, iteratorStateQuaternary.prev = 5, iteratorStateQuaternary.next = 8, customReportApi.customReportDataSourceSQLPreview({
            uuid: componentInstanceQuinary.sourceUuid,
            sql: currentValueIncoming,
            deviceUuids: Array.isArray(componentInstanceQuinary.externalControlsValue.deviceUuids) ? componentInstanceQuinary.externalControlsValue.deviceUuids : [],
            dataUuids: Array.isArray(componentInstanceQuinary.externalControlsValue.dataUuids) ? componentInstanceQuinary.externalControlsValue.dataUuids : []
          });
        case 8:
          if (currentValueIndexed = iteratorStateQuaternary.sent, (currentValueJoined = currentValueIndexed && currentValueIndexed.data) && Number(currentValueJoined.code) === 0) {
            iteratorStateQuaternary.next = 12;
            break;
          }
          throw new Error(currentValueJoined && currentValueJoined.error ? currentValueJoined.error : componentInstanceQuinary.$t("customReport.externalSqlExecuteFailed"));
        case 12:
          currentValueKeyed = Array.isArray(currentValueJoined.columns) ? currentValueJoined.columns : [];
          currentValueLinked = currentValueKeyed.map(function (entryItemAuxiliary?: DynamicValue) {
            return {
              name: entryItemAuxiliary.name,
              label: entryItemAuxiliary.label || entryItemAuxiliary.name,
              type: entryItemAuxiliary.type || "string"
            };
          });
          componentInstanceQuinary.fields = currentValueLinked;
          componentInstanceQuinary.$emit("fields", currentValueLinked);
          componentInstanceQuinary.sqlState = "success";
          currentValueLocal = Array.isArray(currentValueJoined.rows) ? currentValueJoined.rows.length : 0;
          componentInstanceQuinary.sqlMessage = componentInstanceQuinary.$t("customReport.externalSqlSuccess", {
            rowCount: currentValueLocal,
            fieldCount: currentValueLinked.length
          });
          iteratorStateQuaternary.next = 27;
          break;
        case 21:
          iteratorStateQuaternary.prev = 21;
          iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(5);
          componentInstanceQuinary.fields = [];
          componentInstanceQuinary.$emit("fields", []);
          componentInstanceQuinary.sqlState = "error";
          componentInstanceQuinary.sqlMessage = iteratorStateQuaternary.t0.message || componentInstanceQuinary.$t("customReport.externalSqlExecuteFailed");
        case 27:
          return iteratorStateQuaternary.prev = 27, componentInstanceQuinary.sqlPreviewLoading = false, iteratorStateQuaternary.finish(27);
        case 30:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary, null, [[5, 21, 27, 30]]);
  }))();
}
const __state: Record<string, DynamicValue> = {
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
__watch(() => __getPath(sfcVm, "externalControlsValue.externalTable"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  sfcVm.isExternal && !sfcVm.sqlMode && itemValue && itemValue !== sfcVm.activeTable && sfcVm.loadColumns(itemValue, ++sfcVm.requestGeneration);
});
__watch(() => sfcVm["dataset"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  sfcVm.requestGeneration += 1;
  sfcVm.tables = [];
  sfcVm.fields = [];
  sfcVm.deviceValues = [];
  sfcVm.dataValues = [];
  sfcVm.activeTable = "";
  sfcVm.tablesLoading = false;
  sfcVm.columnsLoading = false;
  sfcVm.resetSQLState();
  String(fieldValue || "").startsWith("external:") && String(currentValue || "").startsWith("external:") && fieldValue !== currentValue ? (sfcVm.emitValue({
    externalTable: "",
    externalColumns: [],
    externalTimeColumn: "",
    externalDeviceColumn: "",
    externalDataColumn: "",
    deviceUuids: [],
    dataUuids: [],
    externalSql: sfcVm.externalControlsValue.externalSql || "",
    externalSqlMode: Boolean(sfcVm.externalControlsValue.externalSqlMode)
  }), sfcVm.externalControlsValue.externalSqlMode ? sfcVm.$emit("fields", []) : __nextTick(sfcVm.loadTables)) : sfcVm.isExternal && !sfcVm.sqlMode && sfcVm.loadTables();
});
__onMounted(function () {
  sfcVm.isExternal && !sfcVm.sqlMode && sfcVm.loadTables();
});
__onBeforeUnmount(function () {
  sfcVm.requestGeneration += 1;
});
defineExpose(sfcVm);</script>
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
