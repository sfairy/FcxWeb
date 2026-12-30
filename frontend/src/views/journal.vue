<template>
<section class="runtime-log">
  <div class="query-panel">
    <a-row :gutter="[16,8]">
      <a-col span="4">
        <div class="filter-item">
          <label>
            {{ $t("runtimeLog.timeRange") }}</label>
            <a-range-picker :show-time="{format:'HH:mm:ss'}" format="YYYY-MM-DD HH:mm:ss" :allow-clear="false" v-model="filters.timeRange" style="width: 100%" @change="markTimeRangeCustom">
            </a-range-picker>
          </div>
        </a-col>
        <a-col span="3">
          <div class="filter-item">
            <label>
              {{ $t("runtimeLog.level") }}</label>
              <a-select v-model="filters.level" style="width: 100%">
                <a-select-option value="">
                  {{ $t("runtimeLog.allLevels") }}</a-select-option>
                  <a-select-option value="ERROR">
                    {{ $t("runtimeLog.error") }}</a-select-option>
                    <a-select-option value="WARNING">
                      {{ $t("runtimeLog.warning") }}</a-select-option>
                      <a-select-option value="INFO">
                        {{ $t("runtimeLog.info") }}</a-select-option>
                        <a-select-option value="DEBUG">
                          {{ $t("runtimeLog.debug") }}</a-select-option>
                        </a-select>
                      </div>
                    </a-col>
                    <a-col span="3">
                      <div class="filter-item">
                        <label>
                          {{ $t("runtimeLog.module") }}</label>
                          <a-select v-model="filters.module" style="width: 100%">
                            <a-select-option value="">
                              {{ $t("runtimeLog.allModules") }}</a-select-option>
                              <template v-for="moduleList2 in moduleList">
                                <a-select-option :key="moduleList2.value" :value="moduleList2.value">
                                  {{ moduleList2.label }}</a-select-option>
                                </template>
                              </a-select>
                            </div>
                          </a-col>
                          <a-col span="3">
                            <div class="filter-item">
                              <label>
                                {{ $t("runtimeLog.status") }}</label>
                                <a-select v-model="filters.status" style="width: 100%">
                                  <a-select-option value="">
                                    {{ $t("runtimeLog.allStatuses") }}</a-select-option>
                                    <a-select-option value="active">
                                      {{ $t("runtimeLog.active") }}</a-select-option>
                                      <a-select-option value="resolved">
                                        {{ $t("runtimeLog.resolved") }}</a-select-option>
                                      </a-select>
                                    </div>
                                  </a-col>
                                  <a-col span="3">
                                    <div class="filter-item">
                                      <label>
                                        {{ $t("runtimeLog.deviceSelect") }}</label>
                                        <a-tree-select :tree-data="deviceTreeData" tree-checkable="" max-tag-count="3" show-search="" tree-node-filter-prop="title" :replace-fields="{value:'key',title:'text'}" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :placeholder="$t('runtimeLog.devicePlaceholder')" allow-clear="" v-model="filters.deviceUUIDs" style="width: 100%" @change="onDeviceTreeCheck">
                                        </a-tree-select>
                                      </div>
                                    </a-col>
                                    <a-col span="4">
                                      <div class="filter-item">
                                        <label>
                                          {{ $t("runtimeLog.keyword") }}</label>
                                          <a-input :placeholder="$t('runtimeLog.keywordPlaceholder')" allow-clear="" v-model="filters.keyword" style="width: 100%" @pressEnter="query">
                                          </a-input>
                                        </div>
                                      </a-col>
                                    </a-row>
                                    <div class="query-toolbar">
                                      <div class="summary-bar">
                                        <span>
                                          {{ $t("runtimeLog.totalCount",{count:stats.totalCount}) }}</span>
                                          <span class="summary-divider">
                                          </span>
                                          <span class="summary-active">
                                            {{ $t("runtimeLog.activeCount",{count:stats.activeCount}) }}</span>
                                            <span class="summary-error">
                                              {{ $t("runtimeLog.errorCount",{count:stats.errorCount}) }}</span>
                                            </div>
                                            <div class="filter-actions">
                                              <a-popover placement="bottomRight" trigger="click">
                                                <div slot="content" class="write-level-config">
                                                  <div class="write-level-title">
                                                    {{ $t("runtimeLog.writeLevels") }}</div>
                                                    <div class="write-level-hint">
                                                      {{ $t("runtimeLog.writeLevelsHint") }}</div>
                                                      <a-checkbox-group v-model="writeLevels">
                                                      </a-checkbox-group>
                                                      <div class="write-level-actions">
                                                        <a-button type="primary" size="small" :loading="configSaving" @click="saveRuntimeLogConfig">
                                                          {{ " "+$t("runtimeLog.saveLevels")+" " }}</a-button>
                                                        </div>
                                                      </div>
                                                      <a-button :loading="configLoading">
                                                        <a-icon type="setting">
                                                        </a-icon>
                                                        {{ " "+$t("runtimeLog.writeSettings")+" " }}</a-button>
                                                      </a-popover>
                                                      <span class="auto-refresh">
                                                        <a-switch size="small" v-model="autoRefresh" @change="configureAutoRefresh">
                                                        </a-switch>
                                                        <span>
                                                          {{ $t("runtimeLog.autoRefresh") }}</span>
                                                        </span>
                                                        <a-tooltip :title="$t('runtimeLog.refresh')">
                                                          <a-button :loading="loading" class="icon-button" @click="load">
                                                            <a-icon type="reload">
                                                            </a-icon>
                                                          </a-button>
                                                        </a-tooltip>
                                                        <a-button :loading="exporting" :disabled="loading" @click="download">
                                                          <a-icon type="download">
                                                          </a-icon>
                                                          {{ " "+$t("runtimeLog.download")+" " }}</a-button>
                                                          <a-button type="primary" :loading="loading" @click="query">
                                                            <a-icon type="search">
                                                            </a-icon>
                                                            {{ " "+$t("runtimeLog.query")+" " }}</a-button>
                                                          </div>
                                                        </div>
                                                      </div>
                                                      <a-table row-key="id" :loading="loading" :columns="columns" :data-source="rows" :pagination="pagination" class="runtime-table" @change="handleTableChange">
                                                        <template #level="slotScope">
                                                          <a-tag :color="levelColor(slotScope)">
                                                            {{ levelLabel(slotScope) }}</a-tag>
                                                          </template>
                                                          <template #message="slotScope">
                                                            <div class="message-cell">
                                                              <strong :title="eventMessage(slotData)">
                                                                {{ " "+(eventMessage(slotData).length>30?eventMessage(slotData).slice(0,30)+"...":eventMessage(slotData))+" " }}
                                                              </strong>
                                                            </div>
                                                          </template>
                                                          <template #device="slotScope">
                                                            <div class="device-cell">
                                                              <span :title="slotScope">
                                                                {{ (slotScope||"-")+"-" }}
                                                                <template v-if="slotData.remoteAddress">
                                                                  <small :title="slotData.remoteAddress">
                                                                    {{ slotData.remoteAddress }}</small>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                </span>
                                                              </div>
                                                            </template>
                                                            <template #lastSeenAt="slotScope">
                                                              {{ " "+formatTime(slotScope)+" " }}</template>
                                                              <template #status="slotScope">
                                                                <a-badge :status="'active'===slotScope?'error':'success'" :text="statusLabel(slotScope)">
                                                                </a-badge>
                                                              </template>
                                                              <template #actions="slotScope">
                                                                <a-button type="link" size="small" @click="(clickEvent) => (showDetails(slotData))">
                                                                  {{ " "+$t("runtimeLog.details")+" " }}</a-button>
                                                                </template>
                                                              </a-table>
                                                              <a-drawer :title="$t('runtimeLog.detailTitle')" :width="drawerWidth" :visible="drawerVisible" @close="(closeEvent) => { drawerVisible=false; }">
                                                                <template v-if="selected">
                                                                  <a-descriptions column="1" bordered="" size="small">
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
                                                                                        {{ selected.deviceName||"-" }}</a-descriptions-item>
                                                                                        <a-descriptions-item :label="$t('runtimeLog.deviceUuid')">
                                                                                          {{ selected.deviceUuid||"-" }}</a-descriptions-item>
                                                                                          <a-descriptions-item :label="$t('runtimeLog.remoteAddress')">
                                                                                            {{ selected.remoteAddress||"-" }}</a-descriptions-item>
                                                                                            <a-descriptions-item :label="$t('runtimeLog.errorDetail')">
                                                                                              <span class="detail-text">
                                                                                                {{ selected.errorDetail||"-" }}</span>
                                                                                              </a-descriptions-item>
                                                                                              <a-descriptions-item :label="$t('runtimeLog.context')">
                                                                                                <pre class="detail-code">
                                                                                                  {{ formatContext(selected.contextJson) }}</pre>
                                                                                                </a-descriptions-item>
                                                                                              </a-descriptions>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                          </a-drawer>
                                                                                        </section>
</template>

<script>import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import moment from "moment";
import * as runtimeLogApi from "@/api/services/runtimeLogApi.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import * as localizationMessages from "@/locales/localizationMessages.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment;
var localValue,
  localValue2,
  cNRecord = {
    CN: ["zh-CN", "en-US"],
    HK: ["zh-HK", "zh-CN", "en-US"],
    US: ["en-US", "zh-CN"]
  },
  itemList = ["zh-CN", "zh-HK", "en-US"],
  localValue3 = (localValue = Object.create(null), localValue2 = [], Object.keys(localizationMessages.messages || {}).forEach(function (item) {
    var itemValue = localizationMessages.messages[item];
    itemList.forEach(function (item2) {
      var item2Value = itemValue[item2];
      if ("string" == typeof item2Value && item2Value) {
        var computedValue2 = function (sliceValue, itemIndex) {
          for (var itemList2 = [], numericValue = 0, numericValue2 = 0, textValue = "^", literalValue = /\{(\d+)\}/g, execValue = literalValue.exec(sliceValue); execValue;) {
            var derivedList = sliceValue.slice(numericValue, execValue.index);
            textValue += replaceResult(derivedList) + "([\\s\\S]*?)";
            numericValue2 += derivedList.length;
            itemList2.push(execValue[1]);
            numericValue = execValue.index + execValue[0].length;
            execValue = literalValue.exec(sliceValue);
          }
          if (!itemList2.length) return null;
          var derivedList2 = sliceValue.slice(numericValue);
          return (numericValue2 += derivedList2.length) ? {
            entry: itemIndex,
            indexes: itemList2,
            literalLength: numericValue2,
            pattern: new RegExp(textValue + replaceResult(derivedList2) + "$")
          } : null;
        }(item2Value, itemValue);
        computedValue2 ? localValue2.push(computedValue2) : localValue[item2Value] || (localValue[item2Value] = itemValue);
      }
    });
  }), localValue2.sort(function (leftItem, leftItem2) {
    return leftItem2.literalLength - leftItem.literalLength;
  }), {
    exact: localValue,
    patterns: localValue2
  });
function formattedText(currentValue, entryValue, dataValue, optionValue) {
  if (!localizationMessages.messages) return "";
  var selectedValue = currentValue ? localizationMessages.messages[String(currentValue)] : null;
  if (selectedValue) return formattedText2(selectedValue, entryValue, dataValue);
  for (var numericValue3 = 0, itemList3 = [optionValue, currentValue]; numericValue3 < itemList3.length; numericValue3++) {
    var computedValue3 = createResult(itemList3[numericValue3]);
    if (computedValue3) return formattedText2(computedValue3.entry, computedValue3.params, dataValue);
  }
  return "";
}
function formattedText2(inputValue, resultValue, cellValue) {
  var localValue4,
    memberValue = cNRecord[function (rowValue) {
      var normalizedText = String(rowValue || "").toLowerCase().replace(/_/g, "-");
      return "hk" === normalizedText || normalizedText.startsWith("zh-hant") || /zh-(hk|tw|mo)/.test(normalizedText) ? "HK" : "us" === normalizedText || normalizedText.startsWith("en") ? "US" : "CN";
    }(cellValue)],
    computedValue4 = createForOfIteratorHelper(memberValue);
  try {
    for (computedValue4.s(); !(localValue4 = computedValue4.n()).done;) {
      var fieldValue = localValue4.value;
      if ("string" == typeof inputValue[fieldValue] && inputValue[fieldValue]) return resolveValue(inputValue[fieldValue], resultValue);
    }
  } catch (localValue5) {
    computedValue4.e(localValue5);
  } finally {
    computedValue4.f();
  }
  return "";
}
function createResult(payloadValue) {
  if ("string" != typeof payloadValue || !payloadValue) return null;
  var value7Value = localValue3.exact[payloadValue];
  if (value7Value) return {
    entry: value7Value,
    params: {}
  };
  var localValue6,
    computedValue5 = createForOfIteratorHelper(localValue3.patterns);
  try {
    var localValue7,
      handleAction = function () {
        var fieldValue2 = localValue6.value,
          execValue2 = fieldValue2.pattern.exec(payloadValue);
        if (!execValue2) return 0;
        var resultRecord = {};
        return fieldValue2.indexes.forEach(function (item3, itemIndex2) {
          resultRecord[item3] = execValue2[itemIndex2 + 1];
        }), {
          v: {
            entry: fieldValue2.entry,
            params: resultRecord
          }
        };
      };
    for (computedValue5.s(); !(localValue6 = computedValue5.n()).done;) if ((localValue7 = handleAction()) !== 0 && localValue7) return localValue7.v;
  } catch (localValue8) {
    computedValue5.e(localValue8);
  } finally {
    computedValue5.f();
  }
  return null;
}
function replaceResult(replaceValue) {
  return replaceValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function resolveValue(replaceValue2, valueA) {
  return valueA && "object" === typeofValue(valueA) ? replaceValue2.replace(/\{(\d+)\}/g, function (leftItem3, leftItem4) {
    var leftItem4Value = valueA[leftItem4];
    return null == leftItem4Value ? leftItem3 : String(leftItem4Value);
  }) : replaceValue2;
}
export default {
  name: "RuntimeLog",
  data: function () {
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
      rows: [],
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
    drawerWidth: function () {
      return "undefined" != typeof window && window.innerWidth < 680 ? "100%" : 600;
    },
    moduleList: function () {
      var componentInstance = this;
      return this.availableModules.map(function (item4) {
        return {
          value: item4.module,
          label: componentInstance.moduleLabel(item4.module)
        };
      });
    }
  },
  created: function () {
    this.loadDeviceTree();
    this.loadModules();
    this.loadRuntimeLogConfig();
    this.load();
  },
  beforeDestroy: function () {
    this.clearRefreshTimer();
  },
  methods: {
    loadModules: function () {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue9;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return prevValue.prev = 0, prevValue.next = 3, runtimeLogApi.getRuntimeLogModules({});
            case 3:
              (localValue9 = prevValue.sent).data && localValue9.data.code === 0 && (componentInstance2.availableModules = localValue9.data.modules || []);
              prevValue.next = 10;
              break;
            case 7:
              prevValue.prev = 7;
              prevValue.t0 = prevValue.catch(0);
              componentInstance2.availableModules = [];
            case 10:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue2, null, [[0, 7]]);
      }))();
    },
    loadRuntimeLogConfig: function () {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue10;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return componentInstance3.configLoading = true, prevValue2.prev = 1, prevValue2.next = 4, runtimeLogApi.getRuntimeLogConfig();
            case 4:
              localValue10 = prevValue2.sent;
              componentInstance3.assertQueryResponse(localValue10);
              componentInstance3.writeLevels = localValue10.data.levels || [];
              componentInstance3.supportedWriteLevels = localValue10.data.supportedLevels || componentInstance3.supportedWriteLevels;
              prevValue2.next = 13;
              break;
            case 10:
              prevValue2.prev = 10;
              prevValue2.t0 = prevValue2.catch(1);
              componentInstance3.$message.error(componentInstance3.$t("runtimeLog.configLoadFailed"));
            case 13:
              return prevValue2.prev = 13, componentInstance3.configLoading = false, prevValue2.finish(13);
            case 16:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue3, null, [[1, 10, 13, 16]]);
      }))();
    },
    saveRuntimeLogConfig: function () {
      var componentInstance4 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue11;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              if (!componentInstance4.configSaving) {
                prevValue3.next = 2;
                break;
              }
              return prevValue3.abrupt("return");
            case 2:
              return componentInstance4.configSaving = true, prevValue3.prev = 3, prevValue3.next = 6, runtimeLogApi.saveRuntimeLogConfig({
                levels: componentInstance4.writeLevels
              });
            case 6:
              localValue11 = prevValue3.sent;
              componentInstance4.assertQueryResponse(localValue11);
              componentInstance4.writeLevels = localValue11.data.levels || [];
              componentInstance4.$message.success(componentInstance4.$t("runtimeLog.configSaveSuccess"));
              prevValue3.next = 15;
              break;
            case 12:
              prevValue3.prev = 12;
              prevValue3.t0 = prevValue3.catch(3);
              componentInstance4.$message.error(componentInstance4.$t("runtimeLog.configSaveFailed"));
            case 15:
              return prevValue3.prev = 15, componentInstance4.configSaving = false, prevValue3.finish(15);
            case 18:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue4, null, [[3, 12, 15, 18]]);
      }))();
    },
    loadDeviceTree: function () {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue12;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              return componentInstance5.deviceTreeLoading = true, prevValue4.prev = 1, prevValue4.next = 4, monitorApi.monitorTree();
            case 4:
              (localValue12 = prevValue4.sent).data.code === 0 && (componentInstance5.deviceTreeData = localValue12.data.list || []);
              prevValue4.next = 10;
              break;
            case 8:
              prevValue4.prev = 8;
              prevValue4.t0 = prevValue4.catch(1);
            case 10:
              return prevValue4.prev = 10, componentInstance5.deviceTreeLoading = false, prevValue4.finish(10);
            case 13:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue5, null, [[1, 8, 10, 13]]);
      }))();
    },
    onDeviceTreeCheck: function () {
      this.query();
    },
    load: function () {
      var componentInstance6 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6() {
        var localValue13;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              if (!componentInstance6.loading) {
                prevValue5.next = 2;
                break;
              }
              return prevValue5.abrupt("return");
            case 2:
              return componentInstance6.refreshRollingTimeRange(), componentInstance6.loading = true, prevValue5.prev = 4, prevValue5.next = 7, runtimeLogApi.getRuntimeLog(componentInstance6.queryParams(componentInstance6.pagination.current, componentInstance6.pagination.pageSize));
            case 7:
              localValue13 = prevValue5.sent;
              componentInstance6.assertQueryResponse(localValue13);
              componentInstance6.rows = localValue13.data.list || [];
              componentInstance6.pagination.total = localValue13.data.total || 0;
              componentInstance6.stats = localValue13.data.stats || {
                totalCount: 0,
                activeCount: 0,
                errorCount: 0
              };
              prevValue5.next = 17;
              break;
            case 14:
              prevValue5.prev = 14;
              prevValue5.t0 = prevValue5.catch(4);
              componentInstance6.$message.error(componentInstance6.$t("runtimeLog.queryFailed"));
            case 17:
              return prevValue5.prev = 17, componentInstance6.loading = false, prevValue5.finish(17);
            case 20:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue6, null, [[4, 14, 17, 20]]);
      }))();
    },
    query: function () {
      this.pagination.current = 1;
      this.load();
    },
    queryParams: function (valueB, valueC) {
      var selectedValue2 = this.filters.timeRange || [];
      return {
        page: valueB,
        pageSize: valueC,
        startTime: selectedValue2[0] ? selectedValue2[0].format("YYYY-MM-DD HH:mm:ss") : "",
        endTime: selectedValue2[1] ? selectedValue2[1].format("YYYY-MM-DD HH:mm:ss") : "",
        level: this.filters.level,
        module: this.filters.module,
        deviceUUIDs: this.filters.deviceUUIDs || [],
        status: this.filters.status,
        keyword: this.filters.keyword
      };
    },
    refreshRollingTimeRange: function () {
      if (this.rollingTimeRange) {
        var resolvedValue = computedValue.a();
        this.filters.timeRange = [resolvedValue.clone().subtract(24, "hours"), resolvedValue];
      }
    },
    markTimeRangeCustom: function () {
      this.rollingTimeRange = false;
    },
    assertQueryResponse: function (response) {
      if (!response.data || response.data.code !== 0) throw new Error(response.data && response.data.message);
    },
    download: function () {
      var componentInstance7 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        var localValue14, localValue15, localValue16, localValue17, localValue18, localValue19, localValue20, localValue21, localValue22, localValue23, localValue24;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              if (!componentInstance7.exporting) {
                prevValue6.next = 2;
                break;
              }
              return prevValue6.abrupt("return");
            case 2:
              return componentInstance7.refreshRollingTimeRange(), componentInstance7.exporting = true, prevValue6.prev = 4, localValue15 = 200, prevValue6.next = 8, runtimeLogApi.getRuntimeLog(componentInstance7.queryParams(1, localValue15));
            case 8:
              localValue16 = prevValue6.sent;
              componentInstance7.assertQueryResponse(localValue16);
              localValue17 = localValue16.data.total || 0;
              localValue18 = new Map((localValue16.data.list || []).map(function (item5) {
                return [item5.id, item5];
              }));
              localValue19 = Math.ceil(localValue17 / localValue15);
              localValue20 = 2;
            case 14:
              if (!(localValue20 <= localValue19)) {
                prevValue6.next = 23;
                break;
              }
              return prevValue6.next = 17, runtimeLogApi.getRuntimeLog(componentInstance7.queryParams(localValue20, localValue15));
            case 17:
              localValue21 = prevValue6.sent;
              componentInstance7.assertQueryResponse(localValue21);
              (localValue21.data.list || []).forEach(function (item6) {
                return localValue18.set(item6.id, item6);
              });
            case 20:
              localValue20 += 1;
              prevValue6.next = 14;
              break;
            case 23:
              if ((localValue22 = Array.from(localValue18.values())).length) {
                prevValue6.next = 27;
                break;
              }
              return componentInstance7.$message.info(componentInstance7.$t("runtimeLog.noDataToDownload")), prevValue6.abrupt("return");
            case 27:
              return localValue23 = localValue22.map(function (item7) {
                return {
                  lastSeenAt: componentInstance7.formatTime(item7.lastSeenAt),
                  firstSeenAt: componentInstance7.formatTime(item7.firstSeenAt),
                  resolvedAt: componentInstance7.formatTime(item7.resolvedAt),
                  level: componentInstance7.levelLabel(item7.level),
                  module: item7.module,
                  message: componentInstance7.eventMessage(item7),
                  eventCode: item7.eventCode,
                  deviceName: item7.deviceName || "",
                  deviceUuid: item7.deviceUuid || "",
                  remoteAddress: item7.remoteAddress || "",
                  occurrenceCount: item7.occurrenceCount,
                  status: componentInstance7.statusLabel(item7.status),
                  errorDetail: item7.errorDetail || "",
                  context: componentInstance7.formatContext(item7.contextJson)
                };
              }), localValue14 = {}, objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(objectSpread(localValue14, componentInstance7.$t("runtimeLog.lastSeenAt"), "lastSeenAt"), componentInstance7.$t("runtimeLog.firstSeenAt"), "firstSeenAt"), componentInstance7.$t("runtimeLog.resolvedAt"), "resolvedAt"), componentInstance7.$t("runtimeLog.level"), "level"), componentInstance7.$t("runtimeLog.module"), "module"), componentInstance7.$t("runtimeLog.message"), "message"), componentInstance7.$t("runtimeLog.eventCode"), "eventCode"), componentInstance7.$t("runtimeLog.device"), "deviceName"), componentInstance7.$t("runtimeLog.deviceUuid"), "deviceUuid"), componentInstance7.$t("runtimeLog.remoteAddress"), "remoteAddress"), localValue24 = objectSpread(objectSpread(objectSpread(objectSpread(localValue14, componentInstance7.$t("runtimeLog.occurrenceCount"), "occurrenceCount"), componentInstance7.$t("runtimeLog.status"), "status"), componentInstance7.$t("runtimeLog.errorDetail"), "errorDetail"), componentInstance7.$t("runtimeLog.context"), "context"), prevValue6.next = 31, excelExportUtils.createExportDescriptor(localValue23, localValue24, "".concat(componentInstance7.$t("runtimeLog.exportFileName"), "-").concat(computedValue.a().format("YYYYMMDD-HHmmss")));
            case 31:
              prevValue6.next = 36;
              break;
            case 33:
              prevValue6.prev = 33;
              prevValue6.t0 = prevValue6.catch(4);
              componentInstance7.$message.error(componentInstance7.$t("runtimeLog.downloadFailed"));
            case 36:
              return prevValue6.prev = 36, componentInstance7.exporting = false, prevValue6.finish(36);
            case 39:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue7, null, [[4, 33, 36, 39]]);
      }))();
    },
    handleTableChange: function (pagination2) {
      this.pagination.current = pagination2.current;
      this.pagination.pageSize = pagination2.pageSize;
      this.load();
    },
    configureAutoRefresh: function (valueD) {
      var componentInstance8 = this;
      this.clearRefreshTimer();
      valueD && (this.refreshTimer = window.setInterval(function () {
        return componentInstance8.load();
      }, 15000));
    },
    clearRefreshTimer: function () {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    showDetails: function (valueE) {
      this.selected = valueE;
      this.drawerVisible = true;
    },
    eventMessage: function (eventCodeValue) {
      return eventCodeValue && (formattedText(eventCodeValue.eventCode, this.eventParams(eventCodeValue), this.currentLocale(), eventCodeValue.message) || eventCodeValue.message || eventCodeValue.eventCode) || "";
    },
    eventParams: function (contextJsonValue) {
      var parseContextValue = this.parseContext(contextJsonValue.contextJson);
      return parseContextValue && parseContextValue.params || {};
    },
    currentLocale: function () {
      return this.$i18n && this.$i18n.locale ? this.$i18n.locale : "undefined" != typeof localStorage && localStorage.getItem("lang") || "CN";
    },
    levelLabel: function (valueF) {
      var eRRORRecord = {
        ERROR: "error",
        WARNING: "warning",
        INFO: "info",
        DEBUG: "debug"
      };
      return eRRORRecord[valueF] ? this.$t("runtimeLog.".concat(eRRORRecord[valueF])) : valueF;
    },
    levelColor: function (valueG) {
      return {
        ERROR: "red",
        WARNING: "orange",
        INFO: "blue",
        DEBUG: "default"
      }[valueG] || "default";
    },
    moduleLabel: function (valueH) {
      return "flow" === valueH || "video" === valueH ? this.$t("runtimeLog.".concat(valueH)) : {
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
      }[valueH] || valueH;
    },
    statusLabel: function (valueJ) {
      return "active" === valueJ ? this.$t("runtimeLog.active") : this.$t("runtimeLog.resolved");
    },
    formatTime: function (valueK) {
      return valueK ? computedValue.a(valueK).format("YYYY-MM-DD HH:mm:ss") : "-";
    },
    formatContext: function (valueL) {
      var parseContextValue2 = this.parseContext(valueL);
      return parseContextValue2 ? JSON.stringify(parseContextValue2, null, 2) : valueL || "-";
    },
    parseContext: function (valueM) {
      if (!valueM) return null;
      try {
        return JSON.parse(valueM);
      } catch (localValue25) {
        return null;
      }
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-df2dd9fc.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
}
.disabled,
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-select-dropdown-menu-item-group-title {
  height: 32px;
  padding: 0 12px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
  background-color: #f8f8f8;
  line-height: 32px;
}
.plus-icon-enter-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-enter {
  opacity: 0;
}
.plus-icon-leave-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-leave-to {
  opacity: 0;
}
.plus-icon-enter-to {
  opacity: 1;
}
.code-box-actions {
  padding-top: 12px;
  text-align: center;
  opacity: 0.7;
  -webkit-transition: opacity 0.3s;
  transition: opacity 0.3s;
}
.code-box-meta .demo-description > h4,
.code-box-meta > h4 {
  position: absolute;
  top: -14px;
  padding: 1px 8px;
  margin-left: 16px;
  color: #777;
  border-radius: 2px 2px 0 0;
  background: #fff;
  font-size: 14px;
  width: auto;
}
.code-box {
  border: 1px solid #ebedf0;
  border-radius: 2px;
  display: inline-block;
  width: 100%;
  position: relative;
  margin: 0 0 16px;
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-6a3298eb.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-2d0c5e61 0.4s linear infinite;
  animation: nprogress-spinner-2d0c5e61 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-2d0c5e61 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-2d0c5e61 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.runtime-log {
  min-width: 0;
  padding: 16px;
  background: #fff;
}
.query-panel {
  padding-bottom: 14px;
  border-bottom: 1px solid #e8e8e8;
}
.filter-item {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 4px;
}
.filter-item label {
  color: rgba(0, 0, 0, 0.65);
  font-size: 12px;
  line-height: 18px;
}
.query-toolbar {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 1px;
  margin-top: 14px;
}
.query-toolbar,
.filter-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.filter-actions {
  gap: 8px;
  -ms-flex-negative: 0;
  flex-shrink: 0;
}
.icon-button {
  width: 32px;
  padding: 0;
}
.auto-refresh {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
  margin-left: 4px;
  color: rgba(0, 0, 0, 0.65);
  white-space: nowrap;
}
.write-level-config {
  width: 300px;
}
.write-level-title {
  margin-bottom: 4px;
  font-weight: 600;
}
.write-level-hint {
  margin-bottom: 10px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}
.write-level-config .ant-checkbox-wrapper {
  margin-right: 12px;
  margin-left: 0;
}
.write-level-actions {
  margin-top: 12px;
  text-align: right;
}
.summary-bar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-width: 0;
  min-height: 32px;
  color: rgba(0, 0, 0, 0.65);
  font-size: 13px;
}
.summary-divider {
  width: 1px;
  height: 16px;
  background: #d9d9d9;
}
.summary-active,
.summary-error {
  font-weight: 600;
}
.summary-active {
  color: #d46b08;
}
.summary-error {
  color: #cf1322;
}
.runtime-table {
  margin-top: 16px;
}
.runtime-table .ant-table-thead > tr > th {
  padding-top: 8px;
  padding-bottom: 8px;
  background: #f6f8fa;
  color: rgba(0, 0, 0, 0.65);
  font-weight: 500;
}
.runtime-table .ant-table-tbody > tr > td {
  padding-top: 8px;
  padding-bottom: 8px;
}
.runtime-table .ant-pagination {
  margin-bottom: 0;
}
.device-cell,
.message-cell {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.device-cell > span,
.message-cell strong {
  overflow: hidden;
  color: rgba(0, 0, 0, 0.85);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.message-cell strong {
  font-weight: 500;
}
.device-cell small,
.message-cell span {
  overflow: hidden;
  margin-top: 2px;
  color: rgba(0, 0, 0, 0.45);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.detail-text,
.detail-code {
  white-space: pre-wrap;
  word-break: break-word;
}
.detail-code {
  max-height: 280px;
  margin: 0;
  overflow: auto;
  color: rgba(0, 0, 0, 0.75);
  font-size: 12px;
  line-height: 1.6;
}
@media screen and (max-width: 1200px) {
  .runtime-log {
    padding: 12px;
  }
}
@media screen and (max-width: 768px) {
  .runtime-log {
    padding: 12px;
  }
  .query-toolbar {
    -webkit-box-align: stretch;
    -ms-flex-align: stretch;
    align-items: stretch;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    gap: 10px;
  }
  .filter-actions {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
  }
  .summary-bar {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    gap: 8px 12px;
  }
}
</style>
