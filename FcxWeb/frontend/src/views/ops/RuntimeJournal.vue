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
                                        <a-tree-select class="u-width-100pct" :tree-data="deviceTreeData" tree-checkable="" :max-tag-count="3" show-search="" tree-node-filter-prop="title" :field-names="{value:'key',title:'text'}" popup-class-name="tree-dropdown-scroll-400" :placeholder="$t('runtimeLog.devicePlaceholder')" allow-clear="" v-model:value="filters.deviceUUIDs" @change="onDeviceTreeCheck">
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
                                                          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;level&quot;) || column.key === &quot;level&quot; || column.dataIndex === &quot;level&quot; || column.slotName === &quot;level&quot;">
                                                            <a-tag :color="levelColor(text)">
                                                              {{ levelLabel(text) }}</a-tag>
                                                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;message&quot;) || column.key === &quot;message&quot; || column.dataIndex === &quot;message&quot; || column.slotName === &quot;message&quot;">
                                                              <div class="message-cell">
                                                                <strong :title="eventMessage(record)">
                                                                  {{ eventMessage(record).length>30?eventMessage(record).slice(0,30)+'...':eventMessage(record) }}
                                                                </strong>
                                                              </div>
                                                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;device&quot;) || column.key === &quot;device&quot; || column.dataIndex === &quot;device&quot; || column.slotName === &quot;device&quot;">
                                                              <div class="device-cell">
                                                                <span :title="text">
                                                                  {{ text||'-' }}-
                                                                  <template v-if="record.remoteAddress">
                                                                    <small :title="record.remoteAddress">
                                                                      {{ record.remoteAddress }}</small>
                                                                    </template>
                                                                  </span>
                                                                </div>
                                                                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;lastSeenAt&quot;) || column.key === &quot;lastSeenAt&quot; || column.dataIndex === &quot;lastSeenAt&quot; || column.slotName === &quot;lastSeenAt&quot;">
                                                                {{ formatTime(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;status&quot;) || column.key === &quot;status&quot; || column.dataIndex === &quot;status&quot; || column.slotName === &quot;status&quot;">
                                                                  <a-badge :status="'active'===text?'error':'success'" :text="statusLabel(text)">
                                                                  </a-badge>
                                                                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;actions&quot;) || column.key === &quot;actions&quot; || column.dataIndex === &quot;actions&quot; || column.slotName === &quot;actions&quot;">
                                                                  <a-button type="link" size="small" @click="showDetails(record)">
                                                                    {{ $t('runtimeLog.details') }}</a-button>
                                                                            </template>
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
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
import { getLocale } from "@/locales";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "RuntimeLog" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
var localValue: DynamicValue,
  fieldValue,
  cNRecord: Record<string, DynamicValue> = {
    CN: ["zh-CN", "en-US"],
    HK: ["zh-HK", "zh-CN", "en-US"],
    US: ["en-US", "zh-CN"]
  },
  itemList: DynamicValue[] = ["zh-CN", "zh-HK", "en-US"],
  fieldValue2 = (localValue = Object.create(null), fieldValue = [], Object.keys(localizationMessages.messages || {}).forEach(function (entryItem?: DynamicValue) {
    var itemValue = localizationMessages.messages[entryItem];
    itemList.forEach(function (entryItem) {
      var item2Value = itemValue[entryItem];
      if ("string" == typeof item2Value && item2Value) {
        var computedValue = function (sliceValue?: DynamicValue, itemIndex?: DynamicValue) {
          for (var secondaryUuidList: DynamicValue[] = [], numericValue = 0, numericValue2 = 0, textPayload = "^", literalValue = /\{(\d+)\}/g, execValue = literalValue.exec(sliceValue); execValue;) {
            var derivedList = sliceValue.slice(numericValue, execValue.index);
            textPayload += replaceResult(derivedList) + "([\\s\\S]*?)";
            numericValue2 += derivedList.length;
            secondaryUuidList.push(execValue[1]);
            numericValue = execValue.index + execValue[0].length;
            execValue = literalValue.exec(sliceValue);
          }
          if (!secondaryUuidList.length) return null;
          var derivedList2 = sliceValue.slice(numericValue);
          return (numericValue2 += derivedList2.length) ? {
            entry: itemIndex,
            indexes: secondaryUuidList,
            literalLength: numericValue2,
            pattern: new RegExp(textPayload + replaceResult(derivedList2) + "$")
          } : null;
        }(item2Value, itemValue);
        computedValue ? fieldValue.push(computedValue) : localValue[item2Value] || (localValue[item2Value] = itemValue);
      }
    });
  }), fieldValue.sort(function (leftItem?: DynamicValue, leftItem2?) {
    return leftItem2.literalLength - leftItem.literalLength;
  }), {
    exact: localValue,
    patterns: fieldValue
  });
function formattedText(fieldValue, entryValue?: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue) {
  if (!localizationMessages.messages) return "";
  var selectedValue = fieldValue ? localizationMessages.messages[String(fieldValue)] : null;
  if (selectedValue) return formattedText2(selectedValue, entryValue, dataValue);
  for (var numericValue = 0, aiProviders = [optionValue, fieldValue]; numericValue < aiProviders.length; numericValue++) {
    var computedValue = createResult(aiProviders[numericValue]);
    if (computedValue) return formattedText2(computedValue.entry, computedValue.params, dataValue);
  }
  return "";
}
function formattedText2(inputValue?: DynamicValue, resultValue?: DynamicValue, cellValue?: DynamicValue) {
  var fieldValue2,
    memberValue = cNRecord[function (rowValue?: DynamicValue) {
      var normalizedText = String(rowValue || "").toLowerCase().replace(/_/g, "-");
      return "hk" === normalizedText || normalizedText.startsWith("zh-hant") || /zh-(hk|tw|mo)/.test(normalizedText) ? "HK" : "us" === normalizedText || normalizedText.startsWith("en") ? "US" : "CN";
    }(cellValue)],
    computedValue = createIterator(memberValue);
  try {
    for (computedValue.s(); !(fieldValue2 = computedValue.n()).done;) {
      var fieldValue = fieldValue2.value;
      if ("string" == typeof inputValue[fieldValue] && inputValue[fieldValue]) return resolveValue(inputValue[fieldValue], resultValue);
    }
  } catch (fieldValue) {
    computedValue.e(fieldValue);
  } finally {
    computedValue.f();
  }
  return "";
}
function createResult(payloadValue?: DynamicValue) {
  if ("string" != typeof payloadValue || !payloadValue) return null;
  var value7Value = fieldValue2.exact[payloadValue];
  if (value7Value) return {
    entry: value7Value,
    params: {}
  };
  var fieldValue,
    computedValue = createIterator(fieldValue2.patterns);
  try {
    var fieldValue2,
      handleAction = function () {
        var fieldValue = fieldValue.value,
          execValue = fieldValue.pattern.exec(payloadValue);
        if (!execValue) return 0;
        var resultRecord: DynamicValue = {};
        return fieldValue.indexes.forEach(function (entryItem, itemIndex) {
          resultRecord[entryItem] = execValue[itemIndex + 1];
        }), {
          v: {
            entry: fieldValue.entry,
            params: resultRecord
          }
        };
      };
    for (computedValue.s(); !(fieldValue = computedValue.n()).done;) if ((fieldValue2 = handleAction()) !== 0 && fieldValue2) return fieldValue2.v;
  } catch (fieldValue) {
    computedValue.e(fieldValue);
  } finally {
    computedValue.f();
  }
  return null;
}
function replaceResult(replaceValue?: DynamicValue) {
  return replaceValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function resolveValue(replaceValue, fieldValue) {
  return fieldValue && "object" === typeOfValue(fieldValue) ? replaceValue.replace(/\{(\d+)\}/g, function (leftItem, leftItem2) {
    var leftItem4Value = fieldValue[leftItem2];
    return null == leftItem4Value ? leftItem : String(leftItem4Value);
  }) : replaceValue;
}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const loading = ref(undefined);
const deviceTreeData = ref(undefined);
const deviceTreeLoading = ref(undefined);
const availableModules = ref(undefined);
const exporting = ref(undefined);
const configLoading = ref(undefined);
const configSaving = ref(undefined);
const writeLevels = ref(undefined);
const supportedWriteLevels = ref(undefined);
const tableRows = ref(undefined);
const selected = ref(undefined);
const drawerVisible = ref(undefined);
const autoRefresh = ref(undefined);
const rollingTimeRange = ref(undefined);
const refreshTimer = ref(undefined);
const filters = ref(undefined);
const stats = ref(undefined);
const pagination = ref(undefined);
const columns = ref(undefined);
const drawerWidth = computed(function () {
  return "undefined" != typeof window && window.innerWidth < 680 ? "100%" : 600;
});
const moduleList = computed(function () {
  return state.availableModules.map(function (entryItem) {
    return {
      value: entryItem.module,
      label: state.moduleLabel(entryItem.module)
    };
  });
});
function loadModules() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.prev = 0, prevValue.next = 3, runtimeLogApi.getRuntimeLogModules({});
        case 3:
          (fieldValue = prevValue.sent).data && isSuccessCode(fieldValue.data.code) && (state.availableModules = fieldValue.data.modules || []);
          prevValue.next = 10;
          break;
        case 7:
          prevValue.prev = 7;
          prevValue.t0 = prevValue.catch(0);
          state.availableModules = [];
        case 10:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[0, 7]]);
  }))();
}
function loadRuntimeLogConfig() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return state.configLoading = true, loopCursor.prev = 1, loopCursor.next = 4, runtimeLogApi.getRuntimeLogConfig();
        case 4:
          fieldValue = loopCursor.sent;
          state.assertQueryResponse(fieldValue);
          state.writeLevels = fieldValue.data.levels || [];
          state.supportedWriteLevels = fieldValue.data.supportedLevels || state.supportedWriteLevels;
          loopCursor.next = 13;
          break;
        case 10:
          loopCursor.prev = 10;
          loopCursor.t0 = loopCursor.catch(1);
          message.error(state.$t("runtimeLog.configLoadFailed"));
        case 13:
          return loopCursor.prev = 13, state.configLoading = false, loopCursor.finish(13);
        case 16:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[1, 10, 13, 16]]);
  }))();
}
function saveRuntimeLogConfig() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!state.configSaving) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return state.configSaving = true, loopCursor.prev = 3, loopCursor.next = 6, runtimeLogApi.saveRuntimeLogConfig({
            levels: state.writeLevels
          });
        case 6:
          fieldValue = loopCursor.sent;
          state.assertQueryResponse(fieldValue);
          state.writeLevels = fieldValue.data.levels || [];
          message.success(state.$t("runtimeLog.configSaveSuccess"));
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(3);
          message.error(state.$t("runtimeLog.configSaveFailed"));
        case 15:
          return loopCursor.prev = 15, state.configSaving = false, loopCursor.finish(15);
        case 18:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 12, 15, 18]]);
  }))();
}
function loadDeviceTree() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return state.deviceTreeLoading = true, loopCursor.prev = 1, loopCursor.next = 4, monitorApi.monitorTree();
        case 4:
          isSuccessCode((fieldValue = loopCursor.sent).data.code) && (state.deviceTreeData = fieldValue.data.list || []);
          loopCursor.next = 10;
          break;
        case 8:
          loopCursor.prev = 8;
          loopCursor.t0 = loopCursor.catch(1);
        case 10:
          return loopCursor.prev = 10, state.deviceTreeLoading = false, loopCursor.finish(10);
        case 13:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[1, 8, 10, 13]]);
  }))();
}
function onDeviceTreeCheck() {
  state.query();
}
function load() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!state.loading) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return state.refreshRollingTimeRange(), state.loading = true, loopCursor.prev = 4, loopCursor.next = 7, runtimeLogApi.getRuntimeLog(state.queryParams(state.pagination.current, state.pagination.pageSize));
        case 7:
          fieldValue = loopCursor.sent;
          state.assertQueryResponse(fieldValue);
          state.tableRows = fieldValue.data.list || [];
          state.pagination.total = fieldValue.data.total || 0;
          state.stats = fieldValue.data.stats || {
            totalCount: 0,
            activeCount: 0,
            errorCount: 0
          };
          loopCursor.next = 17;
          break;
        case 14:
          loopCursor.prev = 14;
          loopCursor.t0 = loopCursor.catch(4);
          message.error(state.$t("runtimeLog.queryFailed"));
        case 17:
          return loopCursor.prev = 17, state.loading = false, loopCursor.finish(17);
        case 20:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 14, 17, 20]]);
  }))();
}
function query() {
  state.pagination.current = 1;
  state.load();
}
function queryParams(fieldValue, fieldValue2) {
  var endpointMap = state.filters.timeRange || [];
  return {
    page: fieldValue,
    pageSize: fieldValue2,
    startTime: endpointMap[0] ? endpointMap[0].format("YYYY-MM-DD HH:mm:ss") : "",
    endTime: endpointMap[1] ? endpointMap[1].format("YYYY-MM-DD HH:mm:ss") : "",
    level: state.filters.level,
    module: state.filters.module,
    deviceUUIDs: state.filters.deviceUUIDs || [],
    status: state.filters.status,
    keyword: state.filters.keyword
  };
}
function refreshRollingTimeRange() {
  if (state.rollingTimeRange) {
    var resolvedValue = computedValue();
    state.filters.timeRange = [resolvedValue.clone().subtract(24, "hours"), resolvedValue];
  }
}
function markTimeRangeCustom() {
  state.rollingTimeRange = false;
}
function assertQueryResponse(response) {
  if (!response.data || !isSuccessCode(response.data.code)) throw new Error(response.data && response.data.message);
}
function download() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6, fieldValue7, fieldValue8, fieldValue9, fieldValue10, fieldValue11;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!state.exporting) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return state.refreshRollingTimeRange(), state.exporting = true, loopCursor.prev = 4, fieldValue2 = 200, loopCursor.next = 8, runtimeLogApi.getRuntimeLog(state.queryParams(1, fieldValue2));
        case 8:
          fieldValue3 = loopCursor.sent;
          state.assertQueryResponse(fieldValue3);
          fieldValue4 = fieldValue3.data.total || 0;
          fieldValue5 = new Map((fieldValue3.data.list || []).map(function (entryItem) {
            return [entryItem.id, entryItem];
          }));
          fieldValue6 = Math.ceil(fieldValue4 / fieldValue2);
          fieldValue7 = 2;
        case 14:
          if (!(fieldValue7 <= fieldValue6)) {
            loopCursor.next = 23;
            break;
          }
          return loopCursor.next = 17, runtimeLogApi.getRuntimeLog(state.queryParams(fieldValue7, fieldValue2));
        case 17:
          fieldValue8 = loopCursor.sent;
          state.assertQueryResponse(fieldValue8);
          (fieldValue8.data.list || []).forEach(function (entryItem) {
            return fieldValue5.set(entryItem.id, entryItem);
          });
        case 20:
          fieldValue7 += 1;
          loopCursor.next = 14;
          break;
        case 23:
          if ((fieldValue9 = Array.from(fieldValue5.values())).length) {
            loopCursor.next = 27;
            break;
          }
          return message.info(state.$t("runtimeLog.noDataToDownload")), loopCursor.abrupt("return");
        case 27:
          return fieldValue10 = fieldValue9.map(function (entryItem) {
            return {
              lastSeenAt: state.formatTime(entryItem.lastSeenAt),
              firstSeenAt: state.formatTime(entryItem.firstSeenAt),
              resolvedAt: state.formatTime(entryItem.resolvedAt),
              level: state.levelLabel(entryItem.level),
              module: entryItem.module,
              message: state.eventMessage(entryItem),
              eventCode: entryItem.eventCode,
              deviceName: entryItem.deviceName || "",
              deviceUuid: entryItem.deviceUuid || "",
              remoteAddress: entryItem.remoteAddress || "",
              occurrenceCount: entryItem.occurrenceCount,
              status: state.statusLabel(entryItem.status),
              errorDetail: entryItem.errorDetail || "",
              context: state.formatContext(entryItem.contextJson)
            };
          }), fieldValue = {}, copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(copyProperties(fieldValue, state.$t("runtimeLog.lastSeenAt"), "lastSeenAt"), state.$t("runtimeLog.firstSeenAt"), "firstSeenAt"), state.$t("runtimeLog.resolvedAt"), "resolvedAt"), state.$t("runtimeLog.level"), "level"), state.$t("runtimeLog.module"), "module"), state.$t("runtimeLog.message"), "message"), state.$t("runtimeLog.eventCode"), "eventCode"), state.$t("runtimeLog.device"), "deviceName"), state.$t("runtimeLog.deviceUuid"), "deviceUuid"), state.$t("runtimeLog.remoteAddress"), "remoteAddress"), fieldValue11 = copyProperties(copyProperties(copyProperties(copyProperties(fieldValue, state.$t("runtimeLog.occurrenceCount"), "occurrenceCount"), state.$t("runtimeLog.status"), "status"), state.$t("runtimeLog.errorDetail"), "errorDetail"), state.$t("runtimeLog.context"), "context"), loopCursor.next = 31, excelExportUtils.createExportDescriptor(fieldValue10, fieldValue11, "".concat(state.$t("runtimeLog.exportFileName"), "-").concat(computedValue().format("YYYYMMDD-HHmmss")));
        case 31:
          loopCursor.next = 36;
          break;
        case 33:
          loopCursor.prev = 33;
          loopCursor.t0 = loopCursor.catch(4);
          message.error(state.$t("runtimeLog.downloadFailed"));
        case 36:
          return loopCursor.prev = 36, state.exporting = false, loopCursor.finish(36);
        case 39:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 33, 36, 39]]);
  }))();
}
function handleTableChange(pagination) {
  state.pagination.current = pagination.current;
  state.pagination.pageSize = pagination.pageSize;
  state.load();
}
function configureAutoRefresh(fieldValue) {
  state.clearRefreshTimer();
  fieldValue && (state.refreshTimer = window.setInterval(function () {
    return state.load();
  }, 15000));
}
function clearRefreshTimer() {
  state.refreshTimer && (window.clearInterval(state.refreshTimer), state.refreshTimer = null);
}
function showDetails(fieldValue) {
  state.selected = fieldValue;
  state.drawerVisible = true;
}
function eventMessage(eventCodeValue) {
  return eventCodeValue && (formattedText(eventCodeValue.eventCode, state.eventParams(eventCodeValue), state.currentLocale(), eventCodeValue.message) || eventCodeValue.message || eventCodeValue.eventCode) || "";
}
function eventParams(contextJsonValue) {
  var parseContextValue = state.parseContext(contextJsonValue.contextJson);
  return parseContextValue && parseContextValue.params || {};
}
function currentLocale() {
  return state.$i18n && getLocale() ? getLocale() : "undefined" != typeof localStorage && localStorage.getItem("lang") || "CN";
}
function levelLabel(fieldValue) {
  var eRRORRecord: Record<string, DynamicValue> = {
    ERROR: "error",
    WARNING: "warning",
    INFO: "info",
    DEBUG: "debug"
  };
  return eRRORRecord[fieldValue] ? state.$t("runtimeLog.".concat(eRRORRecord[fieldValue])) : fieldValue;
}
function levelColor(fieldValue) {
  return ({
    ERROR: "red",
    WARNING: "orange",
    INFO: "blue",
    DEBUG: "default"
  } as Record<string, DynamicValue>)[fieldValue] || "default";
}
function moduleLabel(fieldValue) {
  return "flow" === fieldValue || "video" === fieldValue ? state.$t("runtimeLog.".concat(fieldValue)) : ({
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
  } as Record<string, DynamicValue>)[fieldValue] || fieldValue;
}
function statusLabel(fieldValue) {
  return "active" === fieldValue ? state.$t("runtimeLog.active") : state.$t("runtimeLog.resolved");
}
function formatTime(fieldValue) {
  return fieldValue ? computedValue(fieldValue).format("YYYY-MM-DD HH:mm:ss") : "-";
}
function formatContext(fieldValue) {
  var parseContextValue = state.parseContext(fieldValue);
  return parseContextValue ? JSON.stringify(parseContextValue, null, 2) : fieldValue || "-";
}
function parseContext(fieldValue) {
  if (!fieldValue) return null;
  try {
    return JSON.parse(fieldValue);
  } catch (fieldValue) {
    return null;
  }
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
  title: state.$t("runtimeLog.lastSeenAt"),
  dataIndex: "lastSeenAt",
  width: 165,
  scopedSlots: {
    customRender: "lastSeenAt"
  }
}, {
  title: state.$t("runtimeLog.level"),
  dataIndex: "level",
  width: 80,
  scopedSlots: {
    customRender: "level"
  }
}, {
  title: state.$t("runtimeLog.module"),
  dataIndex: "module",
  width: 90
}, {
  title: state.$t("runtimeLog.message"),
  dataIndex: "message",
  width: 280,
  scopedSlots: {
    customRender: "message"
  }
}, {
  title: state.$t("runtimeLog.device"),
  dataIndex: "deviceName",
  width: 250,
  scopedSlots: {
    customRender: "device"
  }
}, {
  title: state.$t("runtimeLog.occurrenceCount"),
  dataIndex: "occurrenceCount",
  width: 72,
  align: "center"
}, {
  title: state.$t("runtimeLog.status"),
  dataIndex: "status",
  width: 95,
  scopedSlots: {
    customRender: "status"
  }
}, {
  title: state.$t("runtimeLog.action"),
  key: "actions",
  width: 70,
  align: "center",
  scopedSlots: {
    customRender: "actions"
  }
}];
onBeforeUnmount(function () {
  state.clearRefreshTimer();
});
(() => {
  state.loadDeviceTree();
  state.loadModules();
  state.loadRuntimeLogConfig();
  state.load();
})();
defineExpose(state);</script>
<style src="@/styles/views/ops/RuntimeJournal.css"></style>
