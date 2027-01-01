<template>

<section class="runtime-log view-runtime-journal">
  <div class="query-panel">
    <a-row :gutter="[16,8]">
      <a-col :span="4">
        <div class="filter-item">
          <label>
            {{ $t('runtimeLog.timeRange') }}</label>
            <a-range-picker class="u-width-100pct" :show-time="{format:'HH:mm:ss'}" format="YYYY-MM-DD HH:mm:ss" :allow-clear="false" v-model:value="filters.timeRange" @change="markTimeRangeCustom">
            </a-range-picker>
          </div>
        </a-col>
        <a-col :span="3">
          <div class="filter-item">
            <label>
              {{ $t('runtimeLog.level') }}</label>
              <a-select class="u-width-100pct" v-model:value="filters.level">
                <a-select-option value="">
                  {{ $t('runtimeLog.allLevels') }}</a-select-option>
                  <a-select-option value="ERROR">
                    {{ $t('runtimeLog.error') }}</a-select-option>
                    <a-select-option value="WARNING">
                      {{ $t('runtimeLog.warning') }}</a-select-option>
                      <a-select-option value="INFO">
                        {{ $t('runtimeLog.info') }}</a-select-option>
                        <a-select-option value="DEBUG">
                          {{ $t('runtimeLog.debug') }}</a-select-option>
                        </a-select>
                      </div>
                    </a-col>
                    <a-col :span="3">
                      <div class="filter-item">
                        <label>
                          {{ $t('runtimeLog.module') }}</label>
                          <a-select class="u-width-100pct" v-model:value="filters.module">
                            <a-select-option value="">
                              {{ $t('runtimeLog.allModules') }}</a-select-option>
                              <template :key="item.value" v-for="item in moduleList">
                                <a-select-option :value="item.value" >
                                  {{ item.label }}</a-select-option>
                                </template>
                              </a-select>
                            </div>
                          </a-col>
                          <a-col :span="3">
                            <div class="filter-item">
                              <label>
                                {{ $t('runtimeLog.status') }}</label>
                                <a-select class="u-width-100pct" v-model:value="filters.status">
                                  <a-select-option value="">
                                    {{ $t('runtimeLog.allStatuses') }}</a-select-option>
                                    <a-select-option value="active">
                                      {{ $t('runtimeLog.active') }}</a-select-option>
                                      <a-select-option value="resolved">
                                        {{ $t('runtimeLog.resolved') }}</a-select-option>
                                      </a-select>
                                    </div>
                                  </a-col>
                                  <a-col :span="3">
                                    <div class="filter-item">
                                      <label>
                                        {{ $t('runtimeLog.deviceSelect') }}</label>
                                        <a-tree-select class="u-width-100pct" :tree-data="deviceTreeData" tree-checkable="" :max-tag-count="3" show-search="" tree-node-filter-prop="title" :replace-fields="{value:'key',title:'text'}" popup-class-name="tree-dropdown-scroll-400" :placeholder="$t('runtimeLog.devicePlaceholder')" allow-clear="" v-model:value="filters.deviceUUIDs" @change="onDeviceTreeCheck">
                                        </a-tree-select>
                                      </div>
                                    </a-col>
                                    <a-col :span="4">
                                      <div class="filter-item">
                                        <label>
                                          {{ $t('runtimeLog.keyword') }}</label>
                                          <a-input class="u-width-100pct" :placeholder="$t('runtimeLog.keywordPlaceholder')" allow-clear="" v-model:value="filters.keyword" @pressEnter="query">
                                          </a-input>
                                        </div>
                                      </a-col>
                                    </a-row>
                                    <div class="query-toolbar">
                                      <div class="summary-bar">
                                        <span>
                                          {{ $t('runtimeLog.totalCount',{count:stats.totalCount}) }}</span>
                                          <span class="summary-divider">
                                          </span>
                                          <span class="summary-active">
                                            {{ $t('runtimeLog.activeCount',{count:stats.activeCount}) }}</span>
                                            <span class="summary-error">
                                              {{ $t('runtimeLog.errorCount',{count:stats.errorCount}) }}</span>
                                            </div>
                                            <div class="filter-actions">
                                              <a-popover placement="bottomRight" trigger="click">
                                                <template #content><div class="write-level-config" >
                                                  <div class="write-level-title">
                                                    {{ $t('runtimeLog.writeLevels') }}</div>
                                                    <div class="write-level-hint">
                                                      {{ $t('runtimeLog.writeLevelsHint') }}</div>
                                                      <a-checkbox-group v-model:value="writeLevels">
                                                        <template :key="item" v-for="item in supportedWriteLevels">
                                                          <a-checkbox :value="item" >
                                                            {{ levelLabel(item) }}</a-checkbox>
                                                          </template>
                                                        </a-checkbox-group>
                                                        <div class="write-level-actions">
                                                          <a-button type="primary" size="small" :loading="configSaving" @click="saveRuntimeLogConfig">
                                                            {{ $t('runtimeLog.saveLevels') }}</a-button>
                                                          </div>
                                                        </div></template>
                                                        <a-button :loading="configLoading">
                                                          <AppIcon name="setting">
                                                          </AppIcon>
                                                          {{ $t('runtimeLog.writeSettings') }}</a-button>
                                                        </a-popover>
                                                        <span class="auto-refresh">
                                                          <a-switch size="small" v-model:checked="autoRefresh" @change="configureAutoRefresh">
                                                          </a-switch>
                                                          <span>
                                                            {{ $t('runtimeLog.autoRefresh') }}</span>
                                                          </span>
                                                          <a-tooltip :title="$t('runtimeLog.refresh')">
                                                            <a-button class="icon-button" :loading="loading" @click="load">
                                                              <AppIcon name="reload">
                                                              </AppIcon>
                                                            </a-button>
                                                          </a-tooltip>
                                                          <a-button :loading="exporting" :disabled="loading" @click="download">
                                                            <AppIcon name="download">
                                                            </AppIcon>
                                                            {{ $t('runtimeLog.download') }}</a-button>
                                                            <a-button type="primary" :loading="loading" @click="query">
                                                              <AppIcon name="search">
                                                              </AppIcon>
                                                              {{ $t('runtimeLog.query') }}</a-button>
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <a-table class="runtime-table" row-key="id" :loading="loading" :columns="columns" :data-source="tableRows" :pagination="pagination" @change="handleTableChange">
                                                          <template #level="slotScope">
                                                            <a-tag :color="levelColor(slotScope)">
                                                              {{ levelLabel(slotScope) }}</a-tag>
                                                            </template>
                                                            <template #message="slotScope, slotData">
                                                              <div class="message-cell">
                                                                <strong :title="eventMessage(slotData)">
                                                                  {{ eventMessage(slotData).length>30?eventMessage(slotData).slice(0,30)+'...':eventMessage(slotData) }}
                                                                </strong>
                                                              </div>
                                                            </template>
                                                            <template #device="slotScope, slotData">
                                                              <div class="device-cell">
                                                                <span :title="slotScope">
                                                                  {{ slotScope||'-' }}-
                                                                  <template v-if="slotData.remoteAddress">
                                                                    <small :title="slotData.remoteAddress">
                                                                      {{ slotData.remoteAddress }}</small>
                                                                    </template>
                                                                  </span>
                                                                </div>
                                                              </template>
                                                              <template #lastSeenAt="slotScope">
                                                                {{ formatTime(slotScope) }}</template>
                                                                <template #status="slotScope">
                                                                  <a-badge :status="'active'===slotScope?'error':'success'" :text="statusLabel(slotScope)">
                                                                  </a-badge>
                                                                </template>
                                                                <template #actions="slotScope, slotData">
                                                                  <a-button type="link" size="small" @click="showDetails(slotData)">
                                                                    {{ $t('runtimeLog.details') }}</a-button>
                                                                  </template>
                                                                </a-table>
                                                                <a-drawer :title="$t('runtimeLog.detailTitle')" :width="drawerWidth" :open="drawerVisible" @close="(event) => { drawerVisible=false; }">
                                                                  <template v-if="selected">
                                                                    <a-descriptions :column="1" bordered="" size="small">
                                                                      <a-descriptions-item :label="$t('runtimeLog.eventCode')">
                                                                        {{ selected.eventCode }}</a-descriptions-item>
                                                                        <a-descriptions-item :label="$t('runtimeLog.message')">
                                                                          {{ eventMessage(selected) }}</a-descriptions-item>
                                                                          <a-descriptions-item :label="$t('runtimeLog.level')">
                                                                            {{ levelLabel(selected.level) }}</a-descriptions-item>
                                                                            <a-descriptions-item :label="$t('runtimeLog.module')">
                                                                              {{ selected.module }}</a-descriptions-item>
                                                                              <a-descriptions-item :label="$t('runtimeLog.status')">
                                                                                {{ statusLabel(selected.status) }}</a-descriptions-item>
                                                                                <a-descriptions-item :label="$t('runtimeLog.occurrenceCount')">
                                                                                  {{ selected.occurrenceCount }}</a-descriptions-item>
                                                                                  <a-descriptions-item :label="$t('runtimeLog.firstSeenAt')">
                                                                                    {{ formatTime(selected.firstSeenAt) }}</a-descriptions-item>
                                                                                    <a-descriptions-item :label="$t('runtimeLog.lastSeenAt')">
                                                                                      {{ formatTime(selected.lastSeenAt) }}</a-descriptions-item>
                                                                                      <a-descriptions-item :label="$t('runtimeLog.resolvedAt')">
                                                                                        {{ formatTime(selected.resolvedAt) }}</a-descriptions-item>
                                                                                        <a-descriptions-item :label="$t('runtimeLog.device')">
                                                                                          {{ selected.deviceName||'-' }}</a-descriptions-item>
                                                                                          <a-descriptions-item :label="$t('runtimeLog.deviceUuid')">
                                                                                            {{ selected.deviceUuid||'-' }}</a-descriptions-item>
                                                                                            <a-descriptions-item :label="$t('runtimeLog.remoteAddress')">
                                                                                              {{ selected.remoteAddress||'-' }}</a-descriptions-item>
                                                                                              <a-descriptions-item :label="$t('runtimeLog.errorDetail')">
                                                                                                <span class="detail-text">
                                                                                                  {{ selected.errorDetail||'-' }}</span>
                                                                                                </a-descriptions-item>
                                                                                                <a-descriptions-item :label="$t('runtimeLog.context')">
                                                                                                  <pre class="detail-code">
                                                                                                    {{ formatContext(selected.contextJson) }}</pre>
                                                                                                  </a-descriptions-item>
                                                                                                </a-descriptions>
                                                                                              </template>
                                                                                            </a-drawer>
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
import { copyProperties } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { dayjs } from "@/utils/date";
import * as runtimeLogApi from "@/api/services/RuntimeLogApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import { typeOfValue } from "@/utils/common/collection";
import { createIterator } from "@/utils/common/collection";
import * as localizationMessages from "@/locales/LocalizationMessages";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "RuntimeLog" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
var localValue: DynamicValue,
  currentFieldValueSecondary: DynamicValue,
  cNRecord: Record<string, DynamicValue> = {
    CN: ["zh-CN", "en-US"],
    HK: ["zh-HK", "zh-CN", "en-US"],
    US: ["en-US", "zh-CN"]
  },
  itemList: DynamicValue[] = ["zh-CN", "zh-HK", "en-US"],
  currentFieldValueTertiary = (localValue = Object.create(null), currentFieldValueSecondary = [], Object.keys(localizationMessages.messages || {}).forEach(function (entryItem?: DynamicValue) {
    var itemValue = localizationMessages.messages[entryItem];
    itemList.forEach(function (entryItemSecondary?: DynamicValue) {
      var item2Value = itemValue[entryItemSecondary];
      if ("string" == typeof item2Value && item2Value) {
        var computedValueSecondary = function (sliceValue?: DynamicValue, itemIndex?: DynamicValue) {
          for (var secondaryUuidList: DynamicValue[] = [], numericValue = 0, numericValueSecondary = 0, textPayload = "^", literalValue = /\{(\d+)\}/g, execValue = literalValue.exec(sliceValue); execValue;) {
            var derivedList = sliceValue.slice(numericValue, execValue.index);
            textPayload += replaceResult(derivedList) + "([\\s\\S]*?)";
            numericValueSecondary += derivedList.length;
            secondaryUuidList.push(execValue[1]);
            numericValue = execValue.index + execValue[0].length;
            execValue = literalValue.exec(sliceValue);
          }
          if (!secondaryUuidList.length) return null;
          var derivedListSecondary = sliceValue.slice(numericValue);
          return (numericValueSecondary += derivedListSecondary.length) ? {
            entry: itemIndex,
            indexes: secondaryUuidList,
            literalLength: numericValueSecondary,
            pattern: new RegExp(textPayload + replaceResult(derivedListSecondary) + "$")
          } : null;
        }(item2Value, itemValue);
        computedValueSecondary ? currentFieldValueSecondary.push(computedValueSecondary) : localValue[item2Value] || (localValue[item2Value] = itemValue);
      }
    });
  }), currentFieldValueSecondary.sort(function (leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
    return leftItemSecondary.literalLength - leftItem.literalLength;
  }), {
    exact: localValue,
    patterns: currentFieldValueSecondary
  });
function formattedText(currentFieldValue?: DynamicValue, entryValue?: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue) {
  if (!localizationMessages.messages) return "";
  var selectedValue = currentFieldValue ? localizationMessages.messages[String(currentFieldValue)] : null;
  if (selectedValue) return formattedTextSecondary(selectedValue, entryValue, dataValue);
  for (var numericValueTertiary = 0, itemListTertiary: DynamicValue[] = [optionValue, currentFieldValue]; numericValueTertiary < itemListTertiary.length; numericValueTertiary++) {
    var computedValueTertiary = createResult(itemListTertiary[numericValueTertiary]);
    if (computedValueTertiary) return formattedTextSecondary(computedValueTertiary.entry, computedValueTertiary.params, dataValue);
  }
  return "";
}
function formattedTextSecondary(inputValue?: DynamicValue, resultValue?: DynamicValue, cellValue?: DynamicValue) {
  var currentFieldValueQuaternary: DynamicValue,
    memberValue = cNRecord[function (rowValue?: DynamicValue) {
      var normalizedText = String(rowValue || "").toLowerCase().replace(/_/g, "-");
      return "hk" === normalizedText || normalizedText.startsWith("zh-hant") || /zh-(hk|tw|mo)/.test(normalizedText) ? "HK" : "us" === normalizedText || normalizedText.startsWith("en") ? "US" : "CN";
    }(cellValue)],
    computedValueQuaternary = createIterator(memberValue);
  try {
    for (computedValueQuaternary.s(); !(currentFieldValueQuaternary = computedValueQuaternary.n()).done;) {
      var fieldValue = currentFieldValueQuaternary.value;
      if ("string" == typeof inputValue[fieldValue] && inputValue[fieldValue]) return resolveValue(inputValue[fieldValue], resultValue);
    }
  } catch (currentFieldValueQuinary: DynamicValue) {
    computedValueQuaternary.e(currentFieldValueQuinary);
  } finally {
    computedValueQuaternary.f();
  }
  return "";
}
function createResult(payloadValue?: DynamicValue) {
  if ("string" != typeof payloadValue || !payloadValue) return null;
  var value7Value = currentFieldValueTertiary.exact[payloadValue];
  if (value7Value) return {
    entry: value7Value,
    params: {}
  };
  var currentFieldValueSenary: DynamicValue,
    computedValueQuinary = createIterator(currentFieldValueTertiary.patterns);
  try {
    var currentFieldValueSeptenary: DynamicValue,
      handleAction = function () {
        var fieldValueSecondary = currentFieldValueSenary.value,
          execValueSecondary = fieldValueSecondary.pattern.exec(payloadValue);
        if (!execValueSecondary) return 0;
        var resultRecord: DynamicValue = {};
        return fieldValueSecondary.indexes.forEach(function (entryItemTertiary?: DynamicValue, itemIndexSecondary?: DynamicValue) {
          resultRecord[entryItemTertiary] = execValueSecondary[itemIndexSecondary + 1];
        }), {
          v: {
            entry: fieldValueSecondary.entry,
            params: resultRecord
          }
        };
      };
    for (computedValueQuinary.s(); !(currentFieldValueSenary = computedValueQuinary.n()).done;) if ((currentFieldValueSeptenary = handleAction()) !== 0 && currentFieldValueSeptenary) return currentFieldValueSeptenary.v;
  } catch (currentFieldValueOctonary: DynamicValue) {
    computedValueQuinary.e(currentFieldValueOctonary);
  } finally {
    computedValueQuinary.f();
  }
  return null;
}
function replaceResult(replaceValue?: DynamicValue) {
  return replaceValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function resolveValue(replaceValueSecondary?: DynamicValue, fieldValueTertiary?: DynamicValue) {
  return fieldValueTertiary && "object" === typeOfValue(fieldValueTertiary) ? replaceValueSecondary.replace(/\{(\d+)\}/g, function (leftItemTertiary?: DynamicValue, leftItemQuaternary?: DynamicValue) {
    var leftItem4Value = fieldValueTertiary[leftItemQuaternary];
    return null == leftItem4Value ? leftItemTertiary : String(leftItem4Value);
  }) : replaceValueSecondary;
}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const loading = __ref(undefined);
const deviceTreeData = __ref(undefined);
const deviceTreeLoading = __ref(undefined);
const availableModules = __ref(undefined);
const exporting = __ref(undefined);
const configLoading = __ref(undefined);
const configSaving = __ref(undefined);
const writeLevels = __ref(undefined);
const supportedWriteLevels = __ref(undefined);
const tableRows = __ref(undefined);
const selected = __ref(undefined);
const drawerVisible = __ref(undefined);
const autoRefresh = __ref(undefined);
const rollingTimeRange = __ref(undefined);
const refreshTimer = __ref(undefined);
const filters = __ref(undefined);
const stats = __ref(undefined);
const pagination = __ref(undefined);
const columns = __ref(undefined);
const drawerWidth = __computed(function () {
  return "undefined" != typeof window && window.innerWidth < 680 ? "100%" : 600;
});
const moduleList = __computed(function () {
  var componentInstance = __state;
  return __state.availableModules.map(function (entryItemQuaternary?: DynamicValue) {
    return {
      value: entryItemQuaternary.module,
      label: componentInstance.moduleLabel(entryItemQuaternary.module)
    };
  });
});
function loadModules() {
  var componentInstanceSecondary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
    var currentFieldValueNonary: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.prev = 0, prevValue.next = 3, runtimeLogApi.getRuntimeLogModules({});
        case 3:
          (currentFieldValueNonary = prevValue.sent).data && currentFieldValueNonary.data.code === 0 && (componentInstanceSecondary.availableModules = currentFieldValueNonary.data.modules || []);
          prevValue.next = 10;
          break;
        case 7:
          prevValue.prev = 7;
          prevValue.t0 = prevValue.catch(0);
          componentInstanceSecondary.availableModules = [];
        case 10:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueSecondary, null, [[0, 7]]);
  }))();
}
function loadRuntimeLogConfig() {
  var componentInstanceTertiary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
    var currentFieldValueDenary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstanceTertiary.configLoading = true, loopCursor.prev = 1, loopCursor.next = 4, runtimeLogApi.getRuntimeLogConfig();
        case 4:
          currentFieldValueDenary = loopCursor.sent;
          componentInstanceTertiary.assertQueryResponse(currentFieldValueDenary);
          componentInstanceTertiary.writeLevels = currentFieldValueDenary.data.levels || [];
          componentInstanceTertiary.supportedWriteLevels = currentFieldValueDenary.data.supportedLevels || componentInstanceTertiary.supportedWriteLevels;
          loopCursor.next = 13;
          break;
        case 10:
          loopCursor.prev = 10;
          loopCursor.t0 = loopCursor.catch(1);
          __message.error(componentInstanceTertiary.$t("runtimeLog.configLoadFailed"));
        case 13:
          return loopCursor.prev = 13, componentInstanceTertiary.configLoading = false, loopCursor.finish(13);
        case 16:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueTertiary, null, [[1, 10, 13, 16]]);
  }))();
}
function saveRuntimeLogConfig() {
  var componentInstanceQuaternary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueQuaternary() {
    var currentFieldValueAuxiliary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          if (!componentInstanceQuaternary.configSaving) {
            loopCursorSecondary.next = 2;
            break;
          }
          return loopCursorSecondary.abrupt("return");
        case 2:
          return componentInstanceQuaternary.configSaving = true, loopCursorSecondary.prev = 3, loopCursorSecondary.next = 6, runtimeLogApi.saveRuntimeLogConfig({
            levels: componentInstanceQuaternary.writeLevels
          });
        case 6:
          currentFieldValueAuxiliary = loopCursorSecondary.sent;
          componentInstanceQuaternary.assertQueryResponse(currentFieldValueAuxiliary);
          componentInstanceQuaternary.writeLevels = currentFieldValueAuxiliary.data.levels || [];
          __message.success(componentInstanceQuaternary.$t("runtimeLog.configSaveSuccess"));
          loopCursorSecondary.next = 15;
          break;
        case 12:
          loopCursorSecondary.prev = 12;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(3);
          __message.error(componentInstanceQuaternary.$t("runtimeLog.configSaveFailed"));
        case 15:
          return loopCursorSecondary.prev = 15, componentInstanceQuaternary.configSaving = false, loopCursorSecondary.finish(15);
        case 18:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueQuaternary, null, [[3, 12, 15, 18]]);
  }))();
}
function loadDeviceTree() {
  var componentInstanceQuinary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueQuinary() {
    var currentFieldValueAlternate: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorTertiary?: DynamicValue) {
      for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
        case 0:
          return componentInstanceQuinary.deviceTreeLoading = true, loopCursorTertiary.prev = 1, loopCursorTertiary.next = 4, monitorApi.monitorTree();
        case 4:
          (currentFieldValueAlternate = loopCursorTertiary.sent).data.code === 0 && (componentInstanceQuinary.deviceTreeData = currentFieldValueAlternate.data.list || []);
          loopCursorTertiary.next = 10;
          break;
        case 8:
          loopCursorTertiary.prev = 8;
          loopCursorTertiary.t0 = loopCursorTertiary.catch(1);
        case 10:
          return loopCursorTertiary.prev = 10, componentInstanceQuinary.deviceTreeLoading = false, loopCursorTertiary.finish(10);
        case 13:
        case "end":
          return loopCursorTertiary.stop();
      }
    }, resolveValueQuinary, null, [[1, 8, 10, 13]]);
  }))();
}
function onDeviceTreeCheck() {
  __state.query();
}
function load() {
  var componentInstanceSenary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSenary() {
    var currentFieldValueBackup: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorQuaternary?: DynamicValue) {
      for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
        case 0:
          if (!componentInstanceSenary.loading) {
            loopCursorQuaternary.next = 2;
            break;
          }
          return loopCursorQuaternary.abrupt("return");
        case 2:
          return componentInstanceSenary.refreshRollingTimeRange(), componentInstanceSenary.loading = true, loopCursorQuaternary.prev = 4, loopCursorQuaternary.next = 7, runtimeLogApi.getRuntimeLog(componentInstanceSenary.queryParams(componentInstanceSenary.pagination.current, componentInstanceSenary.pagination.pageSize));
        case 7:
          currentFieldValueBackup = loopCursorQuaternary.sent;
          componentInstanceSenary.assertQueryResponse(currentFieldValueBackup);
          componentInstanceSenary.tableRows = currentFieldValueBackup.data.list || [];
          componentInstanceSenary.pagination.total = currentFieldValueBackup.data.total || 0;
          componentInstanceSenary.stats = currentFieldValueBackup.data.stats || {
            totalCount: 0,
            activeCount: 0,
            errorCount: 0
          };
          loopCursorQuaternary.next = 17;
          break;
        case 14:
          loopCursorQuaternary.prev = 14;
          loopCursorQuaternary.t0 = loopCursorQuaternary.catch(4);
          __message.error(componentInstanceSenary.$t("runtimeLog.queryFailed"));
        case 17:
          return loopCursorQuaternary.prev = 17, componentInstanceSenary.loading = false, loopCursorQuaternary.finish(17);
        case 20:
        case "end":
          return loopCursorQuaternary.stop();
      }
    }, resolveValueSenary, null, [[4, 14, 17, 20]]);
  }))();
}
function query() {
  __state.pagination.current = 1;
  __state.load();
}
function queryParams(fieldValueQuaternary, fieldValueQuinary) {
  var selectedValueSecondary = __state.filters.timeRange || [];
  return {
    page: fieldValueQuaternary,
    pageSize: fieldValueQuinary,
    startTime: selectedValueSecondary[0] ? selectedValueSecondary[0].format("YYYY-MM-DD HH:mm:ss") : "",
    endTime: selectedValueSecondary[1] ? selectedValueSecondary[1].format("YYYY-MM-DD HH:mm:ss") : "",
    level: __state.filters.level,
    module: __state.filters.module,
    deviceUUIDs: __state.filters.deviceUUIDs || [],
    status: __state.filters.status,
    keyword: __state.filters.keyword
  };
}
function refreshRollingTimeRange() {
  if (__state.rollingTimeRange) {
    var resolvedValue = computedValue();
    __state.filters.timeRange = [resolvedValue.clone().subtract(24, "hours"), resolvedValue];
  }
}
function markTimeRangeCustom() {
  __state.rollingTimeRange = false;
}
function assertQueryResponse(response) {
  if (!response.data || response.data.code !== 0) throw new Error(response.data && response.data.message);
}
function download() {
  var componentInstanceSeptenary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSeptenary() {
    var currentFieldValueCached: DynamicValue, currentFieldValueCandidate: DynamicValue, currentFieldValueCaptured: DynamicValue, currentFieldValueCombined: DynamicValue, currentFieldValueCompact: DynamicValue, currentFieldValueComputed: DynamicValue, currentFieldValueContextual: DynamicValue, currentFieldValueCurrent: DynamicValue, currentFieldValueDerived: DynamicValue, currentFieldValueDetailed: DynamicValue, currentFieldValueEffective: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorQuinary?: DynamicValue) {
      for (;;) switch (loopCursorQuinary.prev = loopCursorQuinary.next) {
        case 0:
          if (!componentInstanceSeptenary.exporting) {
            loopCursorQuinary.next = 2;
            break;
          }
          return loopCursorQuinary.abrupt("return");
        case 2:
          return componentInstanceSeptenary.refreshRollingTimeRange(), componentInstanceSeptenary.exporting = true, loopCursorQuinary.prev = 4, currentFieldValueCandidate = 200, loopCursorQuinary.next = 8, runtimeLogApi.getRuntimeLog(componentInstanceSeptenary.queryParams(1, currentFieldValueCandidate));
        case 8:
          currentFieldValueCaptured = loopCursorQuinary.sent;
          componentInstanceSeptenary.assertQueryResponse(currentFieldValueCaptured);
          currentFieldValueCombined = currentFieldValueCaptured.data.total || 0;
          currentFieldValueCompact = new Map((currentFieldValueCaptured.data.list || []).map(function (entryItemQuinary?: DynamicValue) {
            return [entryItemQuinary.id, entryItemQuinary];
          }));
          currentFieldValueComputed = Math.ceil(currentFieldValueCombined / currentFieldValueCandidate);
          currentFieldValueContextual = 2;
        case 14:
          if (!(currentFieldValueContextual <= currentFieldValueComputed)) {
            loopCursorQuinary.next = 23;
            break;
          }
          return loopCursorQuinary.next = 17, runtimeLogApi.getRuntimeLog(componentInstanceSeptenary.queryParams(currentFieldValueContextual, currentFieldValueCandidate));
        case 17:
          currentFieldValueCurrent = loopCursorQuinary.sent;
          componentInstanceSeptenary.assertQueryResponse(currentFieldValueCurrent);
          (currentFieldValueCurrent.data.list || []).forEach(function (entryItemSenary?: DynamicValue) {
            return currentFieldValueCompact.set(entryItemSenary.id, entryItemSenary);
          });
        case 20:
          currentFieldValueContextual += 1;
          loopCursorQuinary.next = 14;
          break;
        case 23:
          if ((currentFieldValueDerived = Array.from(currentFieldValueCompact.values())).length) {
            loopCursorQuinary.next = 27;
            break;
          }
          return __message.info(componentInstanceSeptenary.$t("runtimeLog.noDataToDownload")), loopCursorQuinary.abrupt("return");
        case 27:
          return currentFieldValueDetailed = currentFieldValueDerived.map(function (entryItemSeptenary?: DynamicValue) {
            return {
              lastSeenAt: componentInstanceSeptenary.formatTime(entryItemSeptenary.lastSeenAt),
              firstSeenAt: componentInstanceSeptenary.formatTime(entryItemSeptenary.firstSeenAt),
              resolvedAt: componentInstanceSeptenary.formatTime(entryItemSeptenary.resolvedAt),
              level: componentInstanceSeptenary.levelLabel(entryItemSeptenary.level),
              module: entryItemSeptenary.module,
              message: componentInstanceSeptenary.eventMessage(entryItemSeptenary),
              eventCode: entryItemSeptenary.eventCode,
              deviceName: entryItemSeptenary.deviceName || "",
              deviceUuid: entryItemSeptenary.deviceUuid || "",
              remoteAddress: entryItemSeptenary.remoteAddress || "",
              occurrenceCount: entryItemSeptenary.occurrenceCount,
              status: componentInstanceSeptenary.statusLabel(entryItemSeptenary.status),
              errorDetail: entryItemSeptenary.errorDetail || "",
              context: componentInstanceSeptenary.formatContext(entryItemSeptenary.contextJson)
            };
          }), currentFieldValueCached = {}, copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(currentFieldValueCached, componentInstanceSeptenary.$t("runtimeLog.lastSeenAt"), "lastSeenAt"), componentInstanceSeptenary.$t("runtimeLog.firstSeenAt"), "firstSeenAt"), componentInstanceSeptenary.$t("runtimeLog.resolvedAt"), "resolvedAt"), componentInstanceSeptenary.$t("runtimeLog.level"), "level"), componentInstanceSeptenary.$t("runtimeLog.module"), "module"), componentInstanceSeptenary.$t("runtimeLog.message"), "message"), componentInstanceSeptenary.$t("runtimeLog.eventCode"), "eventCode"), componentInstanceSeptenary.$t("runtimeLog.device"), "deviceName"), componentInstanceSeptenary.$t("runtimeLog.deviceUuid"), "deviceUuid"), componentInstanceSeptenary.$t("runtimeLog.remoteAddress"), "remoteAddress"), currentFieldValueEffective = copyProperties(copyProperties(copyProperties(copyProperties(currentFieldValueCached, componentInstanceSeptenary.$t("runtimeLog.occurrenceCount"), "occurrenceCount"), componentInstanceSeptenary.$t("runtimeLog.status"), "status"), componentInstanceSeptenary.$t("runtimeLog.errorDetail"), "errorDetail"), componentInstanceSeptenary.$t("runtimeLog.context"), "context"), loopCursorQuinary.next = 31, excelExportUtils.createExportDescriptor(currentFieldValueDetailed, currentFieldValueEffective, "".concat(componentInstanceSeptenary.$t("runtimeLog.exportFileName"), "-").concat(computedValue().format("YYYYMMDD-HHmmss")));
        case 31:
          loopCursorQuinary.next = 36;
          break;
        case 33:
          loopCursorQuinary.prev = 33;
          loopCursorQuinary.t0 = loopCursorQuinary.catch(4);
          __message.error(componentInstanceSeptenary.$t("runtimeLog.downloadFailed"));
        case 36:
          return loopCursorQuinary.prev = 36, componentInstanceSeptenary.exporting = false, loopCursorQuinary.finish(36);
        case 39:
        case "end":
          return loopCursorQuinary.stop();
      }
    }, resolveValueSeptenary, null, [[4, 33, 36, 39]]);
  }))();
}
function handleTableChange(pagination) {
  __state.pagination.current = pagination.current;
  __state.pagination.pageSize = pagination.pageSize;
  __state.load();
}
function configureAutoRefresh(fieldValueSenary) {
  var componentInstanceOctonary = __state;
  __state.clearRefreshTimer();
  fieldValueSenary && (__state.refreshTimer = window.setInterval(function () {
    return componentInstanceOctonary.load();
  }, 15000));
}
function clearRefreshTimer() {
  __state.refreshTimer && (window.clearInterval(__state.refreshTimer), __state.refreshTimer = null);
}
function showDetails(fieldValueSeptenary) {
  __state.selected = fieldValueSeptenary;
  __state.drawerVisible = true;
}
function eventMessage(eventCodeValue) {
  return eventCodeValue && (formattedText(eventCodeValue.eventCode, __state.eventParams(eventCodeValue), __state.currentLocale(), eventCodeValue.message) || eventCodeValue.message || eventCodeValue.eventCode) || "";
}
function eventParams(contextJsonValue) {
  var parseContextValue = __state.parseContext(contextJsonValue.contextJson);
  return parseContextValue && parseContextValue.params || {};
}
function currentLocale() {
  return __state.$i18n && __getLocale() ? __getLocale() : "undefined" != typeof localStorage && localStorage.getItem("lang") || "CN";
}
function levelLabel(fieldValueOctonary) {
  var eRRORRecord: Record<string, DynamicValue> = {
    ERROR: "error",
    WARNING: "warning",
    INFO: "info",
    DEBUG: "debug"
  };
  return eRRORRecord[fieldValueOctonary] ? __state.$t("runtimeLog.".concat(eRRORRecord[fieldValueOctonary])) : fieldValueOctonary;
}
function levelColor(fieldValueNonary) {
  return ({
    ERROR: "red",
    WARNING: "orange",
    INFO: "blue",
    DEBUG: "default"
  } as Record<string, DynamicValue>)[fieldValueNonary] || "default";
}
function moduleLabel(fieldValueDenary) {
  return "flow" === fieldValueDenary || "video" === fieldValueDenary ? __state.$t("runtimeLog.".concat(fieldValueDenary)) : ({
    modbus: "Modbus",
    s7: "S7",
    opcua: "OPCUA",
    snmp: "SNMP",
    bacnet: "BACnet",
    iec61850: "IEC61850",
    iec104: "IEC104",
    cjt188: "CJT188",
    dlt645: "DLT645",
    fins: "FINS",
    hj212: "HJ212",
    mqtt: "MQTT",
    mqtt_push: "MQTT-Push",
    netnode: "Netnode"
  } as Record<string, DynamicValue>)[fieldValueDenary] || fieldValueDenary;
}
function statusLabel(fieldValueAuxiliary) {
  return "active" === fieldValueAuxiliary ? __state.$t("runtimeLog.active") : __state.$t("runtimeLog.resolved");
}
function formatTime(fieldValueAlternate) {
  return fieldValueAlternate ? computedValue(fieldValueAlternate).format("YYYY-MM-DD HH:mm:ss") : "-";
}
function formatContext(fieldValueBackup) {
  var parseContextValueSecondary = __state.parseContext(fieldValueBackup);
  return parseContextValueSecondary ? JSON.stringify(parseContextValueSecondary, null, 2) : fieldValueBackup || "-";
}
function parseContext(fieldValueCached) {
  if (!fieldValueCached) return null;
  try {
    return JSON.parse(fieldValueCached);
  } catch (currentFieldValueExpanded: DynamicValue) {
    return null;
  }
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get deviceTreeData() {return deviceTreeData.value;},
  set deviceTreeData(v: DynamicValue) {deviceTreeData.value = v;},
  get deviceTreeLoading() {return deviceTreeLoading.value;},
  set deviceTreeLoading(v: DynamicValue) {deviceTreeLoading.value = v;},
  get availableModules() {return availableModules.value;},
  set availableModules(v: DynamicValue) {availableModules.value = v;},
  get exporting() {return exporting.value;},
  set exporting(v: DynamicValue) {exporting.value = v;},
  get configLoading() {return configLoading.value;},
  set configLoading(v: DynamicValue) {configLoading.value = v;},
  get configSaving() {return configSaving.value;},
  set configSaving(v: DynamicValue) {configSaving.value = v;},
  get writeLevels() {return writeLevels.value;},
  set writeLevels(v: DynamicValue) {writeLevels.value = v;},
  get supportedWriteLevels() {return supportedWriteLevels.value;},
  set supportedWriteLevels(v: DynamicValue) {supportedWriteLevels.value = v;},
  get tableRows() {return tableRows.value;},
  set tableRows(v: DynamicValue) {tableRows.value = v;},
  get selected() {return selected.value;},
  set selected(v: DynamicValue) {selected.value = v;},
  get drawerVisible() {return drawerVisible.value;},
  set drawerVisible(v: DynamicValue) {drawerVisible.value = v;},
  get autoRefresh() {return autoRefresh.value;},
  set autoRefresh(v: DynamicValue) {autoRefresh.value = v;},
  get rollingTimeRange() {return rollingTimeRange.value;},
  set rollingTimeRange(v: DynamicValue) {rollingTimeRange.value = v;},
  get refreshTimer() {return refreshTimer.value;},
  set refreshTimer(v: DynamicValue) {refreshTimer.value = v;},
  get filters() {return filters.value;},
  set filters(v: DynamicValue) {filters.value = v;},
  get stats() {return stats.value;},
  set stats(v: DynamicValue) {stats.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get drawerWidth() {return drawerWidth.value;},
  get moduleList() {return moduleList.value;},
  loadModules: loadModules,
  loadRuntimeLogConfig: loadRuntimeLogConfig,
  saveRuntimeLogConfig: saveRuntimeLogConfig,
  loadDeviceTree: loadDeviceTree,
  onDeviceTreeCheck: onDeviceTreeCheck,
  load: load,
  query: query,
  queryParams: queryParams,
  refreshRollingTimeRange: refreshRollingTimeRange,
  markTimeRangeCustom: markTimeRangeCustom,
  assertQueryResponse: assertQueryResponse,
  download: download,
  handleTableChange: handleTableChange,
  configureAutoRefresh: configureAutoRefresh,
  clearRefreshTimer: clearRefreshTimer,
  showDetails: showDetails,
  eventMessage: eventMessage,
  eventParams: eventParams,
  currentLocale: currentLocale,
  levelLabel: levelLabel,
  levelColor: levelColor,
  moduleLabel: moduleLabel,
  statusLabel: statusLabel,
  formatTime: formatTime,
  formatContext: formatContext,
  parseContext: parseContext
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
loading.value = false;
deviceTreeData.value = [];
deviceTreeLoading.value = false;
availableModules.value = [];
exporting.value = false;
configLoading.value = false;
configSaving.value = false;
writeLevels.value = [];
supportedWriteLevels.value = ["ERROR", "WARNING", "INFO", "DEBUG"];
tableRows.value = [];
selected.value = null;
drawerVisible.value = false;
autoRefresh.value = false;
rollingTimeRange.value = true;
refreshTimer.value = null;
filters.value = {
  timeRange: [computedValue().subtract(24, "hours"), computedValue()],
  level: "",
  module: "",
  deviceUUIDs: [],
  status: "",
  keyword: ""
};
stats.value = {
  totalCount: 0,
  activeCount: 0,
  errorCount: 0
};
pagination.value = {
  current: 1,
  pageSize: 15,
  total: 0,
  showSizeChanger: true,
  pageSizeOptions: ["20", "50", "100"]
};
columns.value = [{
  title: __state.$t("runtimeLog.lastSeenAt"),
  dataIndex: "lastSeenAt",
  width: 165,
  scopedSlots: {
    customRender: "lastSeenAt"
  }
}, {
  title: __state.$t("runtimeLog.level"),
  dataIndex: "level",
  width: 80,
  scopedSlots: {
    customRender: "level"
  }
}, {
  title: __state.$t("runtimeLog.module"),
  dataIndex: "module",
  width: 90
}, {
  title: __state.$t("runtimeLog.message"),
  dataIndex: "message",
  width: 280,
  scopedSlots: {
    customRender: "message"
  }
}, {
  title: __state.$t("runtimeLog.device"),
  dataIndex: "deviceName",
  width: 250,
  scopedSlots: {
    customRender: "device"
  }
}, {
  title: __state.$t("runtimeLog.occurrenceCount"),
  dataIndex: "occurrenceCount",
  width: 72,
  align: "center"
}, {
  title: __state.$t("runtimeLog.status"),
  dataIndex: "status",
  width: 95,
  scopedSlots: {
    customRender: "status"
  }
}, {
  title: __state.$t("runtimeLog.action"),
  key: "actions",
  width: 70,
  align: "center",
  scopedSlots: {
    customRender: "actions"
  }
}];
__onBeforeUnmount(function () {
  __state.clearRefreshTimer();
});
(() => {
  __state.loadDeviceTree();
  __state.loadModules();
  __state.loadRuntimeLogConfig();
  __state.load();
})();
defineExpose(__state);</script>
<style src="@/styles/views/ops/RuntimeJournal.css"></style>
