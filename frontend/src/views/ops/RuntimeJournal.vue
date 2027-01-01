<template>
<section class="runtime-log">
  <div class="query-panel">
    <a-row :gutter="[16,8]">
      <a-col :span="4">
        <div class="filter-item">
          <label>
            {{ $t('runtimeLog.timeRange') }}</label>
            <a-range-picker style="width: 100%" :show-time="{format:'HH:mm:ss'}" format="YYYY-MM-DD HH:mm:ss" :allow-clear="false" v-model="filters.timeRange" @change="markTimeRangeCustom">
            </a-range-picker>
          </div>
        </a-col>
        <a-col :span="3">
          <div class="filter-item">
            <label>
              {{ $t('runtimeLog.level') }}</label>
              <a-select style="width: 100%" v-model="filters.level">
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
                          <a-select style="width: 100%" v-model="filters.module">
                            <a-select-option value="">
                              {{ $t('runtimeLog.allModules') }}</a-select-option>
                              <template v-for="item in moduleList">
                                <a-select-option :value="item.value" :key="item.value">
                                  {{ item.label }}</a-select-option>
                                </template>
                              </a-select>
                            </div>
                          </a-col>
                          <a-col :span="3">
                            <div class="filter-item">
                              <label>
                                {{ $t('runtimeLog.status') }}</label>
                                <a-select style="width: 100%" v-model="filters.status">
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
                                        <a-tree-select style="width: 100%" :tree-data="deviceTreeData" tree-checkable="" :max-tag-count="3" show-search="" tree-node-filter-prop="title" :replace-fields="{value:'key',title:'text'}" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :placeholder="$t('runtimeLog.devicePlaceholder')" allow-clear="" v-model="filters.deviceUUIDs" @change="onDeviceTreeCheck">
                                        </a-tree-select>
                                      </div>
                                    </a-col>
                                    <a-col :span="4">
                                      <div class="filter-item">
                                        <label>
                                          {{ $t('runtimeLog.keyword') }}</label>
                                          <a-input style="width: 100%" :placeholder="$t('runtimeLog.keywordPlaceholder')" allow-clear="" v-model.trim="filters.keyword" @pressEnter="query">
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
                                                <div class="write-level-config" slot="content">
                                                  <div class="write-level-title">
                                                    {{ $t('runtimeLog.writeLevels') }}</div>
                                                    <div class="write-level-hint">
                                                      {{ $t('runtimeLog.writeLevelsHint') }}</div>
                                                      <a-checkbox-group v-model="writeLevels">
                                                        <template v-for="item in supportedWriteLevels">
                                                          <a-checkbox :value="item" :key="item">
                                                            {{ levelLabel(item) }}</a-checkbox>
                                                          </template>
                                                        </a-checkbox-group>
                                                        <div class="write-level-actions">
                                                          <a-button type="primary" size="small" :loading="configSaving" @click="saveRuntimeLogConfig">
                                                            {{ $t('runtimeLog.saveLevels') }}</a-button>
                                                          </div>
                                                        </div>
                                                        <a-button :loading="configLoading">
                                                          <a-icon type="setting">
                                                          </a-icon>
                                                          {{ $t('runtimeLog.writeSettings') }}</a-button>
                                                        </a-popover>
                                                        <span class="auto-refresh">
                                                          <a-switch size="small" v-model="autoRefresh" @change="configureAutoRefresh">
                                                          </a-switch>
                                                          <span>
                                                            {{ $t('runtimeLog.autoRefresh') }}</span>
                                                          </span>
                                                          <a-tooltip :title="$t('runtimeLog.refresh')">
                                                            <a-button class="icon-button" :loading="loading" @click="load">
                                                              <a-icon type="reload">
                                                              </a-icon>
                                                            </a-button>
                                                          </a-tooltip>
                                                          <a-button :loading="exporting" :disabled="loading" @click="download">
                                                            <a-icon type="download">
                                                            </a-icon>
                                                            {{ $t('runtimeLog.download') }}</a-button>
                                                            <a-button type="primary" :loading="loading" @click="query">
                                                              <a-icon type="search">
                                                              </a-icon>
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
                                                                <a-drawer :title="$t('runtimeLog.detailTitle')" :width="drawerWidth" :visible="drawerVisible" @close="(event) => { drawerVisible=false; }">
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import moment from "moment";
import * as runtimeLogApi from "@/api/services/RuntimeLogApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import * as localizationMessages from "@/locales/LocalizationMessages";
const computedValue: any = moment;
var localValue: any,
  currentValueSecondary: any,
  cNRecord: Record<string, any> = {
    CN: ["zh-CN", "en-US"],
    HK: ["zh-HK", "zh-CN", "en-US"],
    US: ["en-US", "zh-CN"]
  },
  itemList: any[] = ["zh-CN", "zh-HK", "en-US"],
  currentValueTertiary = (localValue = Object.create(null), currentValueSecondary = [], Object.keys(localizationMessages.messages || {}).forEach(function(this: any, entryItem?: any) {
    var itemValue = localizationMessages.messages[entryItem];
    itemList.forEach(function(this: any, entryItemSecondary?: any) {
      var item2Value = itemValue[entryItemSecondary];
      if ("string" == typeof item2Value && item2Value) {
        var computedValueSecondary = function(this: any, sliceValue?: any, itemIndex?: any) {
          for (var itemListSecondary: any[] = [], numericValue = 0, numericValueSecondary = 0, textValue = "^", literalValue = /\{(\d+)\}/g, execValue = literalValue.exec(sliceValue); execValue;) {
            var derivedList = sliceValue.slice(numericValue, execValue.index);
            textValue += replaceResult(derivedList) + "([\\s\\S]*?)";
            numericValueSecondary += derivedList.length;
            itemListSecondary.push(execValue[1]);
            numericValue = execValue.index + execValue[0].length;
            execValue = literalValue.exec(sliceValue);
          }
          if (!itemListSecondary.length) return null;
          var derivedListSecondary = sliceValue.slice(numericValue);
          return (numericValueSecondary += derivedListSecondary.length) ? {
            entry: itemIndex,
            indexes: itemListSecondary,
            literalLength: numericValueSecondary,
            pattern: new RegExp(textValue + replaceResult(derivedListSecondary) + "$")
          } : null;
        }(item2Value, itemValue);
        computedValueSecondary ? currentValueSecondary.push(computedValueSecondary) : localValue[item2Value] || (localValue[item2Value] = itemValue);
      }
    });
  }), currentValueSecondary.sort(function(this: any, leftItem?: any, leftItemSecondary?: any) {
    return leftItemSecondary.literalLength - leftItem.literalLength;
  }), {
    exact: localValue,
    patterns: currentValueSecondary
  });
function formattedText(this: any, currentValue?: any, entryValue?: any, dataValue?: any, optionValue?: any) {
  if (!localizationMessages.messages) return "";
  var selectedValue = currentValue ? localizationMessages.messages[String(currentValue)] : null;
  if (selectedValue) return formattedTextSecondary(selectedValue, entryValue, dataValue);
  for (var numericValueTertiary = 0, itemListTertiary: any[] = [optionValue, currentValue]; numericValueTertiary < itemListTertiary.length; numericValueTertiary++) {
    var computedValueTertiary = createResult(itemListTertiary[numericValueTertiary]);
    if (computedValueTertiary) return formattedTextSecondary(computedValueTertiary.entry, computedValueTertiary.params, dataValue);
  }
  return "";
}
function formattedTextSecondary(this: any, inputValue?: any, resultValue?: any, cellValue?: any) {
  var currentValueQuaternary: any,
    memberValue = cNRecord[function(this: any, rowValue?: any) {
      var normalizedText = String(rowValue || "").toLowerCase().replace(/_/g, "-");
      return "hk" === normalizedText || normalizedText.startsWith("zh-hant") || /zh-(hk|tw|mo)/.test(normalizedText) ? "HK" : "us" === normalizedText || normalizedText.startsWith("en") ? "US" : "CN";
    }(cellValue)],
    computedValueQuaternary = createForOfIteratorHelper(memberValue);
  try {
    for (computedValueQuaternary.s(); !(currentValueQuaternary = computedValueQuaternary.n()).done;) {
      var fieldValue = currentValueQuaternary.value;
      if ("string" == typeof inputValue[fieldValue] && inputValue[fieldValue]) return resolveValue(inputValue[fieldValue], resultValue);
    }
  } catch (currentValueQuinary: any) {
    computedValueQuaternary.e(currentValueQuinary);
  } finally {
    computedValueQuaternary.f();
  }
  return "";
}
function createResult(this: any, payloadValue?: any) {
  if ("string" != typeof payloadValue || !payloadValue) return null;
  var value7Value = currentValueTertiary.exact[payloadValue];
  if (value7Value) return {
    entry: value7Value,
    params: {}
  };
  var currentValueSenary: any,
    computedValueQuinary = createForOfIteratorHelper(currentValueTertiary.patterns);
  try {
    var currentValueSeptenary: any,
      handleAction = function(this: any) {
        var fieldValueSecondary = currentValueSenary.value,
          execValueSecondary = fieldValueSecondary.pattern.exec(payloadValue);
        if (!execValueSecondary) return 0;
        var resultRecord: any = {};
        return fieldValueSecondary.indexes.forEach(function(this: any, entryItemTertiary?: any, itemIndexSecondary?: any) {
          resultRecord[entryItemTertiary] = execValueSecondary[itemIndexSecondary + 1];
        }), {
          v: {
            entry: fieldValueSecondary.entry,
            params: resultRecord
          }
        };
      };
    for (computedValueQuinary.s(); !(currentValueSenary = computedValueQuinary.n()).done;) if ((currentValueSeptenary = handleAction()) !== 0 && currentValueSeptenary) return currentValueSeptenary.v;
  } catch (currentValueOctonary: any) {
    computedValueQuinary.e(currentValueOctonary);
  } finally {
    computedValueQuinary.f();
  }
  return null;
}
function replaceResult(this: any, replaceValue?: any) {
  return replaceValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function resolveValue(this: any, replaceValueSecondary?: any, fieldValueTertiary?: any) {
  return fieldValueTertiary && "object" === typeofValue(fieldValueTertiary) ? replaceValueSecondary.replace(/\{(\d+)\}/g, function(this: any, leftItemTertiary?: any, leftItemQuaternary?: any) {
    var leftItem4Value = fieldValueTertiary[leftItemQuaternary];
    return null == leftItem4Value ? leftItemTertiary : String(leftItem4Value);
  }) : replaceValueSecondary;
}
export default defineLooseComponent({
  name: "RuntimeLog",
  data: function(this: any) {
    return {
      loading: false,
      deviceTreeData: [],
      deviceTreeLoading: false,
      availableModules: [],
      exporting: false,
      configLoading: false,
      configSaving: false,
      writeLevels: [],
      supportedWriteLevels: ["ERROR", "WARNING", "INFO", "DEBUG"],
      tableRows: [],
      selected: null,
      drawerVisible: false,
      autoRefresh: false,
      rollingTimeRange: true,
      refreshTimer: null,
      filters: {
        timeRange: [computedValue.a().subtract(24, "hours"), computedValue.a()],
        level: "",
        module: "",
        deviceUUIDs: [],
        status: "",
        keyword: ""
      },
      stats: {
        totalCount: 0,
        activeCount: 0,
        errorCount: 0
      },
      pagination: {
        current: 1,
        pageSize: 15,
        total: 0,
        showSizeChanger: true,
        pageSizeOptions: ["20", "50", "100"]
      },
      columns: [{
        title: this.$t("runtimeLog.lastSeenAt"),
        dataIndex: "lastSeenAt",
        width: 165,
        scopedSlots: {
          customRender: "lastSeenAt"
        }
      }, {
        title: this.$t("runtimeLog.level"),
        dataIndex: "level",
        width: 80,
        scopedSlots: {
          customRender: "level"
        }
      }, {
        title: this.$t("runtimeLog.module"),
        dataIndex: "module",
        width: 90
      }, {
        title: this.$t("runtimeLog.message"),
        dataIndex: "message",
        width: 280,
        scopedSlots: {
          customRender: "message"
        }
      }, {
        title: this.$t("runtimeLog.device"),
        dataIndex: "deviceName",
        width: 250,
        scopedSlots: {
          customRender: "device"
        }
      }, {
        title: this.$t("runtimeLog.occurrenceCount"),
        dataIndex: "occurrenceCount",
        width: 72,
        align: "center"
      }, {
        title: this.$t("runtimeLog.status"),
        dataIndex: "status",
        width: 95,
        scopedSlots: {
          customRender: "status"
        }
      }, {
        title: this.$t("runtimeLog.action"),
        key: "actions",
        width: 70,
        align: "center",
        scopedSlots: {
          customRender: "actions"
        }
      }]
    };
  },
  computed: {
    drawerWidth: function(this: any) {
      return "undefined" != typeof window && window.innerWidth < 680 ? "100%" : 600;
    },
    moduleList: function(this: any) {
      var componentInstance = this;
      return this.availableModules.map(function(this: any, entryItemQuaternary?: any) {
        return {
          value: entryItemQuaternary.module,
          label: componentInstance.moduleLabel(entryItemQuaternary.module)
        };
      });
    }
  },
  created: function(this: any) {
    this.loadDeviceTree();
    this.loadModules();
    this.loadRuntimeLogConfig();
    this.load();
  },
  beforeDestroy: function(this: any) {
    this.clearRefreshTimer();
  },
  methods: {
    loadModules: function(this: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueNonary: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return prevValue.prev = 0, prevValue.next = 3, runtimeLogApi.getRuntimeLogModules({});
            case 3:
              (currentValueNonary = prevValue.sent).data && currentValueNonary.data.code === 0 && (componentInstanceSecondary.availableModules = currentValueNonary.data.modules || []);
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
    },
    loadRuntimeLogConfig: function(this: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueDenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return componentInstanceTertiary.configLoading = true, iteratorState.prev = 1, iteratorState.next = 4, runtimeLogApi.getRuntimeLogConfig();
            case 4:
              currentValueDenary = iteratorState.sent;
              componentInstanceTertiary.assertQueryResponse(currentValueDenary);
              componentInstanceTertiary.writeLevels = currentValueDenary.data.levels || [];
              componentInstanceTertiary.supportedWriteLevels = currentValueDenary.data.supportedLevels || componentInstanceTertiary.supportedWriteLevels;
              iteratorState.next = 13;
              break;
            case 10:
              iteratorState.prev = 10;
              iteratorState.t0 = iteratorState.catch(1);
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("runtimeLog.configLoadFailed"));
            case 13:
              return iteratorState.prev = 13, componentInstanceTertiary.configLoading = false, iteratorState.finish(13);
            case 16:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueTertiary, null, [[1, 10, 13, 16]]);
      }))();
    },
    saveRuntimeLogConfig: function(this: any) {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueAuxiliary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              if (!componentInstanceQuaternary.configSaving) {
                iteratorStateSecondary.next = 2;
                break;
              }
              return iteratorStateSecondary.abrupt("return");
            case 2:
              return componentInstanceQuaternary.configSaving = true, iteratorStateSecondary.prev = 3, iteratorStateSecondary.next = 6, runtimeLogApi.saveRuntimeLogConfig({
                levels: componentInstanceQuaternary.writeLevels
              });
            case 6:
              currentValueAuxiliary = iteratorStateSecondary.sent;
              componentInstanceQuaternary.assertQueryResponse(currentValueAuxiliary);
              componentInstanceQuaternary.writeLevels = currentValueAuxiliary.data.levels || [];
              componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("runtimeLog.configSaveSuccess"));
              iteratorStateSecondary.next = 15;
              break;
            case 12:
              iteratorStateSecondary.prev = 12;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(3);
              componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("runtimeLog.configSaveFailed"));
            case 15:
              return iteratorStateSecondary.prev = 15, componentInstanceQuaternary.configSaving = false, iteratorStateSecondary.finish(15);
            case 18:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueQuaternary, null, [[3, 12, 15, 18]]);
      }))();
    },
    loadDeviceTree: function(this: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueAlternate: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              return componentInstanceQuinary.deviceTreeLoading = true, iteratorStateTertiary.prev = 1, iteratorStateTertiary.next = 4, monitorApi.monitorTree();
            case 4:
              (currentValueAlternate = iteratorStateTertiary.sent).data.code === 0 && (componentInstanceQuinary.deviceTreeData = currentValueAlternate.data.list || []);
              iteratorStateTertiary.next = 10;
              break;
            case 8:
              iteratorStateTertiary.prev = 8;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(1);
            case 10:
              return iteratorStateTertiary.prev = 10, componentInstanceQuinary.deviceTreeLoading = false, iteratorStateTertiary.finish(10);
            case 13:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuinary, null, [[1, 8, 10, 13]]);
      }))();
    },
    onDeviceTreeCheck: function(this: any) {
      this.query();
    },
    load: function(this: any) {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any) {
        var currentValueBackup: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              if (!componentInstanceSenary.loading) {
                iteratorStateQuaternary.next = 2;
                break;
              }
              return iteratorStateQuaternary.abrupt("return");
            case 2:
              return componentInstanceSenary.refreshRollingTimeRange(), componentInstanceSenary.loading = true, iteratorStateQuaternary.prev = 4, iteratorStateQuaternary.next = 7, runtimeLogApi.getRuntimeLog(componentInstanceSenary.queryParams(componentInstanceSenary.pagination.current, componentInstanceSenary.pagination.pageSize));
            case 7:
              currentValueBackup = iteratorStateQuaternary.sent;
              componentInstanceSenary.assertQueryResponse(currentValueBackup);
              componentInstanceSenary.tableRows = currentValueBackup.data.list || [];
              componentInstanceSenary.pagination.total = currentValueBackup.data.total || 0;
              componentInstanceSenary.stats = currentValueBackup.data.stats || {
                totalCount: 0,
                activeCount: 0,
                errorCount: 0
              };
              iteratorStateQuaternary.next = 17;
              break;
            case 14:
              iteratorStateQuaternary.prev = 14;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(4);
              componentInstanceSenary.$message.error(componentInstanceSenary.$t("runtimeLog.queryFailed"));
            case 17:
              return iteratorStateQuaternary.prev = 17, componentInstanceSenary.loading = false, iteratorStateQuaternary.finish(17);
            case 20:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueSenary, null, [[4, 14, 17, 20]]);
      }))();
    },
    query: function(this: any) {
      this.pagination.current = 1;
      this.load();
    },
    queryParams: function(this: any, fieldValueQuaternary?: any, fieldValueQuinary?: any) {
      var selectedValueSecondary = this.filters.timeRange || [];
      return {
        page: fieldValueQuaternary,
        pageSize: fieldValueQuinary,
        startTime: selectedValueSecondary[0] ? selectedValueSecondary[0].format("YYYY-MM-DD HH:mm:ss") : "",
        endTime: selectedValueSecondary[1] ? selectedValueSecondary[1].format("YYYY-MM-DD HH:mm:ss") : "",
        level: this.filters.level,
        module: this.filters.module,
        deviceUUIDs: this.filters.deviceUUIDs || [],
        status: this.filters.status,
        keyword: this.filters.keyword
      };
    },
    refreshRollingTimeRange: function(this: any) {
      if (this.rollingTimeRange) {
        var resolvedValue = computedValue.a();
        this.filters.timeRange = [resolvedValue.clone().subtract(24, "hours"), resolvedValue];
      }
    },
    markTimeRangeCustom: function(this: any) {
      this.rollingTimeRange = false;
    },
    assertQueryResponse: function(this: any, response?: any) {
      if (!response.data || response.data.code !== 0) throw new Error(response.data && response.data.message);
    },
    download: function(this: any) {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any) {
        var currentValueCached: any, currentValueCandidate: any, currentValueCaptured: any, currentValueCombined: any, currentValueCompact: any, currentValueComputed: any, currentValueContextual: any, currentValueCurrent: any, currentValueDerived: any, currentValueDetailed: any, currentValueEffective: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              if (!componentInstanceSeptenary.exporting) {
                iteratorStateQuinary.next = 2;
                break;
              }
              return iteratorStateQuinary.abrupt("return");
            case 2:
              return componentInstanceSeptenary.refreshRollingTimeRange(), componentInstanceSeptenary.exporting = true, iteratorStateQuinary.prev = 4, currentValueCandidate = 200, iteratorStateQuinary.next = 8, runtimeLogApi.getRuntimeLog(componentInstanceSeptenary.queryParams(1, currentValueCandidate));
            case 8:
              currentValueCaptured = iteratorStateQuinary.sent;
              componentInstanceSeptenary.assertQueryResponse(currentValueCaptured);
              currentValueCombined = currentValueCaptured.data.total || 0;
              currentValueCompact = new Map((currentValueCaptured.data.list || []).map(function(this: any, entryItemQuinary?: any) {
                return [entryItemQuinary.id, entryItemQuinary];
              }));
              currentValueComputed = Math.ceil(currentValueCombined / currentValueCandidate);
              currentValueContextual = 2;
            case 14:
              if (!(currentValueContextual <= currentValueComputed)) {
                iteratorStateQuinary.next = 23;
                break;
              }
              return iteratorStateQuinary.next = 17, runtimeLogApi.getRuntimeLog(componentInstanceSeptenary.queryParams(currentValueContextual, currentValueCandidate));
            case 17:
              currentValueCurrent = iteratorStateQuinary.sent;
              componentInstanceSeptenary.assertQueryResponse(currentValueCurrent);
              (currentValueCurrent.data.list || []).forEach(function(this: any, entryItemSenary?: any) {
                return currentValueCompact.set(entryItemSenary.id, entryItemSenary);
              });
            case 20:
              currentValueContextual += 1;
              iteratorStateQuinary.next = 14;
              break;
            case 23:
              if ((currentValueDerived = Array.from(currentValueCompact.values())).length) {
                iteratorStateQuinary.next = 27;
                break;
              }
              return componentInstanceSeptenary.$message.info(componentInstanceSeptenary.$t("runtimeLog.noDataToDownload")), iteratorStateQuinary.abrupt("return");
            case 27:
              return currentValueDetailed = currentValueDerived.map(function(this: any, entryItemSeptenary?: any) {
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
              }), currentValueCached = {}, objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(currentValueCached, componentInstanceSeptenary.$t("runtimeLog.lastSeenAt"), "lastSeenAt"), componentInstanceSeptenary.$t("runtimeLog.firstSeenAt"), "firstSeenAt"), componentInstanceSeptenary.$t("runtimeLog.resolvedAt"), "resolvedAt"), componentInstanceSeptenary.$t("runtimeLog.level"), "level"), componentInstanceSeptenary.$t("runtimeLog.module"), "module"), componentInstanceSeptenary.$t("runtimeLog.message"), "message"), componentInstanceSeptenary.$t("runtimeLog.eventCode"), "eventCode"), componentInstanceSeptenary.$t("runtimeLog.device"), "deviceName"), componentInstanceSeptenary.$t("runtimeLog.deviceUuid"), "deviceUuid"), componentInstanceSeptenary.$t("runtimeLog.remoteAddress"), "remoteAddress"), currentValueEffective = objectSpread(objectSpread(objectSpread(objectSpread(currentValueCached, componentInstanceSeptenary.$t("runtimeLog.occurrenceCount"), "occurrenceCount"), componentInstanceSeptenary.$t("runtimeLog.status"), "status"), componentInstanceSeptenary.$t("runtimeLog.errorDetail"), "errorDetail"), componentInstanceSeptenary.$t("runtimeLog.context"), "context"), iteratorStateQuinary.next = 31, excelExportUtils.createExportDescriptor(currentValueDetailed, currentValueEffective, "".concat(componentInstanceSeptenary.$t("runtimeLog.exportFileName"), "-").concat(computedValue.a().format("YYYYMMDD-HHmmss")));
            case 31:
              iteratorStateQuinary.next = 36;
              break;
            case 33:
              iteratorStateQuinary.prev = 33;
              iteratorStateQuinary.t0 = iteratorStateQuinary.catch(4);
              componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("runtimeLog.downloadFailed"));
            case 36:
              return iteratorStateQuinary.prev = 36, componentInstanceSeptenary.exporting = false, iteratorStateQuinary.finish(36);
            case 39:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueSeptenary, null, [[4, 33, 36, 39]]);
      }))();
    },
    handleTableChange: function(this: any, pagination?: any) {
      this.pagination.current = pagination.current;
      this.pagination.pageSize = pagination.pageSize;
      this.load();
    },
    configureAutoRefresh: function(this: any, fieldValueSenary?: any) {
      var componentInstanceOctonary = this;
      this.clearRefreshTimer();
      fieldValueSenary && (this.refreshTimer = window.setInterval(function(this: any) {
        return componentInstanceOctonary.load();
      }, 15000));
    },
    clearRefreshTimer: function(this: any) {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    showDetails: function(this: any, fieldValueSeptenary?: any) {
      this.selected = fieldValueSeptenary;
      this.drawerVisible = true;
    },
    eventMessage: function(this: any, eventCodeValue?: any) {
      return eventCodeValue && (formattedText(eventCodeValue.eventCode, this.eventParams(eventCodeValue), this.currentLocale(), eventCodeValue.message) || eventCodeValue.message || eventCodeValue.eventCode) || "";
    },
    eventParams: function(this: any, contextJsonValue?: any) {
      var parseContextValue = this.parseContext(contextJsonValue.contextJson);
      return parseContextValue && parseContextValue.params || {};
    },
    currentLocale: function(this: any) {
      return this.$i18n && this.$i18n.locale ? this.$i18n.locale : "undefined" != typeof localStorage && localStorage.getItem("lang") || "CN";
    },
    levelLabel: function(this: any, fieldValueOctonary?: any) {
      var eRRORRecord: Record<string, any> = {
        ERROR: "error",
        WARNING: "warning",
        INFO: "info",
        DEBUG: "debug"
      };
      return eRRORRecord[fieldValueOctonary] ? this.$t("runtimeLog.".concat(eRRORRecord[fieldValueOctonary])) : fieldValueOctonary;
    },
    levelColor: function(this: any, fieldValueNonary?: any) {
      return ({
        ERROR: "red",
        WARNING: "orange",
        INFO: "blue",
        DEBUG: "default"
      } as Record<string, any>)[fieldValueNonary] || "default";
    },
    moduleLabel: function(this: any, fieldValueDenary?: any) {
      return "flow" === fieldValueDenary || "video" === fieldValueDenary ? this.$t("runtimeLog.".concat(fieldValueDenary)) : ({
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
      } as Record<string, any>)[fieldValueDenary] || fieldValueDenary;
    },
    statusLabel: function(this: any, fieldValueAuxiliary?: any) {
      return "active" === fieldValueAuxiliary ? this.$t("runtimeLog.active") : this.$t("runtimeLog.resolved");
    },
    formatTime: function(this: any, fieldValueAlternate?: any) {
      return fieldValueAlternate ? computedValue.a(fieldValueAlternate).format("YYYY-MM-DD HH:mm:ss") : "-";
    },
    formatContext: function(this: any, fieldValueBackup?: any) {
      var parseContextValueSecondary = this.parseContext(fieldValueBackup);
      return parseContextValueSecondary ? JSON.stringify(parseContextValueSecondary, null, 2) : fieldValueBackup || "-";
    },
    parseContext: function(this: any, fieldValueCached?: any) {
      if (!fieldValueCached) return null;
      try {
        return JSON.parse(fieldValueCached);
      } catch (currentValueExpanded: any) {
        return null;
      }
    }
  }
});
</script>
<style src="@/styles/views/ops/RuntimeJournal.css"></style>
