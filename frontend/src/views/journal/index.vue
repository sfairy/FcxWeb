<template>
<section class="runtime-log">
  <div class="query-panel">
    <a-row :gutter="[16,8]">
      <a-col span="4">
        <div class="filter-item">
          <label>
            {{ $t("runtimeLog.timeRange") }}</label>
            <a-range-picker :show-time="{format:&quot;HH:mm:ss&quot;}" format="YYYY-MM-DD HH:mm:ss" :allow-clear="false" v-model="filters.timeRange" style="width: 100%" @change="markTimeRangeCustom">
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
                              <template v-for="event297 in moduleList">
                                <a-select-option :key="event297.value" :value="event297.value">
                                  {{ event297.label }}</a-select-option>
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
                                        <a-tree-select :tree-data="deviceTreeData" tree-checkable="" max-tag-count="3" show-search="" tree-node-filter-prop="title" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :placeholder="$t(&quot;runtimeLog.devicePlaceholder&quot;)" allow-clear="" v-model="filters.deviceUUIDs" style="width: 100%" @change="onDeviceTreeCheck">
                                        </a-tree-select>
                                      </div>
                                    </a-col>
                                    <a-col span="4">
                                      <div class="filter-item">
                                        <label>
                                          {{ $t("runtimeLog.keyword") }}</label>
                                          <a-input :placeholder="$t(&quot;runtimeLog.keywordPlaceholder&quot;)" allow-clear="" v-model="filters.keyword" style="width: 100%" @pressEnter="query">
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
                                                        <a-tooltip :title="$t(&quot;runtimeLog.refresh&quot;)">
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
                                                        <template #level="slotProps">
                                                          <a-tag :color="levelColor(slotProps)">
                                                            {{ levelLabel(slotProps) }}</a-tag>
                                                          </template>
                                                          <template #message="slotProps">
                                                            <div class="message-cell">
                                                              <strong :title="eventMessage(slotIndex)">
                                                                {{ " "+(eventMessage(slotIndex).length>30?eventMessage(slotIndex).slice(0,30)+"...":eventMessage(slotIndex))+" " }}
                                                              </strong>
                                                            </div>
                                                          </template>
                                                          <template #device="slotProps">
                                                            <div class="device-cell">
                                                              <span :title="slotProps">
                                                                {{ (slotProps||"-")+"-" }}
                                                                <template v-if="slotIndex.remoteAddress">
                                                                  <small :title="slotIndex.remoteAddress">
                                                                    {{ slotIndex.remoteAddress }}</small>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                </span>
                                                              </div>
                                                            </template>
                                                            <template #lastSeenAt="slotProps">
                                                              {{ " "+formatTime(slotProps)+" " }}</template>
                                                              <template #status="slotProps">
                                                                <a-badge :status="&quot;active&quot;===slotProps?&quot;error&quot;:&quot;success&quot;" :text="statusLabel(slotProps)">
                                                                </a-badge>
                                                              </template>
                                                              <template #actions="slotProps">
                                                                <a-button type="link" size="small" @click="(event329) => (showDetails(slotIndex))">
                                                                  {{ " "+$t("runtimeLog.details")+" " }}</a-button>
                                                                </template>
                                                              </a-table>
                                                              <a-drawer :title="$t(&quot;runtimeLog.detailTitle&quot;)" :width="drawerWidth" :visible="drawerVisible" @close="(event331) => { drawerVisible=false; }">
                                                                <template v-if="selected">
                                                                  <a-descriptions column="1" bordered="" size="small">
                                                                    <a-descriptions-item :label="$t(&quot;runtimeLog.eventCode&quot;)">
                                                                      {{ selected.eventCode }}</a-descriptions-item>
                                                                      <a-descriptions-item :label="$t(&quot;runtimeLog.message&quot;)">
                                                                        {{ eventMessage(selected) }}</a-descriptions-item>
                                                                        <a-descriptions-item :label="$t(&quot;runtimeLog.level&quot;)">
                                                                          {{ levelLabel(selected.level) }}</a-descriptions-item>
                                                                          <a-descriptions-item :label="$t(&quot;runtimeLog.module&quot;)">
                                                                            {{ selected.module }}</a-descriptions-item>
                                                                            <a-descriptions-item :label="$t(&quot;runtimeLog.status&quot;)">
                                                                              {{ statusLabel(selected.status) }}</a-descriptions-item>
                                                                              <a-descriptions-item :label="$t(&quot;runtimeLog.occurrenceCount&quot;)">
                                                                                {{ selected.occurrenceCount }}</a-descriptions-item>
                                                                                <a-descriptions-item :label="$t(&quot;runtimeLog.firstSeenAt&quot;)">
                                                                                  {{ formatTime(selected.firstSeenAt) }}</a-descriptions-item>
                                                                                  <a-descriptions-item :label="$t(&quot;runtimeLog.lastSeenAt&quot;)">
                                                                                    {{ formatTime(selected.lastSeenAt) }}</a-descriptions-item>
                                                                                    <a-descriptions-item :label="$t(&quot;runtimeLog.resolvedAt&quot;)">
                                                                                      {{ formatTime(selected.resolvedAt) }}</a-descriptions-item>
                                                                                      <a-descriptions-item :label="$t(&quot;runtimeLog.device&quot;)">
                                                                                        {{ selected.deviceName||"-" }}</a-descriptions-item>
                                                                                        <a-descriptions-item :label="$t(&quot;runtimeLog.deviceUuid&quot;)">
                                                                                          {{ selected.deviceUuid||"-" }}</a-descriptions-item>
                                                                                          <a-descriptions-item :label="$t(&quot;runtimeLog.remoteAddress&quot;)">
                                                                                            {{ selected.remoteAddress||"-" }}</a-descriptions-item>
                                                                                            <a-descriptions-item :label="$t(&quot;runtimeLog.errorDetail&quot;)">
                                                                                              <span class="detail-text">
                                                                                                {{ selected.errorDetail||"-" }}</span>
                                                                                              </a-descriptions-item>
                                                                                              <a-descriptions-item :label="$t(&quot;runtimeLog.context&quot;)">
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_8 from "@/utils/modules/ade3.js";
import * as module_9 from "@/utils/runtime/c7eb.js";
import * as module_10 from "@/utils/runtime/1da1.js";
import * as module_11 from "@/constants/modules/c1df.js";
import * as module_13 from "@/api/services/ca4c.js";
import * as module_14 from "@/constants/modules/600d.js";
import * as module_15 from "@/utils/modules/e39e.js";
import * as module_16 from "@/utils/modules/53ca.js";
import * as module_17 from "@/utils/modules/b85c.js";
import * as module_18 from "@/constants/modules/12a53.js";
import * as module_29 from "@/utils/modules/2877.js";
import * as __inline_ca4c from "@/api/services/ca4c.js";
import * as __inline_12a53 from "@/constants/modules/12a53.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_b3f8 from "@/constants/modules/b3f8.js";
const local12 = __interopDefault(module_11);
var local6,
  local7,
  record19 = {
    CN: ["zh-CN", "en-US"],
    HK: ["zh-HK", "zh-CN", "en-US"],
    US: ["en-US", "zh-CN"]
  },
  list20 = ["zh-CN", "zh-HK", "en-US"],
  local21 = (local6 = Object.create(null), local7 = [], Object.keys(module_18.messages || {}).forEach(function (param59) {
    var local60 = module_18.messages[param59];
    list20.forEach(function (param63) {
      var local64 = local60[param63];
      if ("string" == typeof local64 && local64) {
        var local65 = function (param69, param70) {
          for (var list71 = [], local72 = 0, local73 = 0, local74 = "^", local75 = /\{(\d+)\}/g, local76 = local75.exec(param69); local76;) {
            var local77 = param69.slice(local72, local76.index);
            local74 += fn25(local77) + "([\\s\\S]*?)";
            local73 += local77.length;
            list71.push(local76[1]);
            local72 = local76.index + local76[0].length;
            local76 = local75.exec(param69);
          }
          if (!list71.length) return null;
          var local78 = param69.slice(local72);
          return (local73 += local78.length) ? {
            entry: param70,
            indexes: list71,
            literalLength: local73,
            pattern: new RegExp(local74 + fn25(local78) + "$")
          } : null;
        }(local64, local60);
        local65 ? local7.push(local65) : local6[local64] || (local6[local64] = local60);
      }
    });
  }), local7.sort(function (param89, param90) {
    return param90.literalLength - param89.literalLength;
  }), {
    exact: local6,
    patterns: local7
  });
function fn22(param93, param94, param95, param96) {
  if (!module_18.messages) return "";
  var local97 = param93 ? module_18.messages[String(param93)] : null;
  if (local97) return fn23(local97, param94, param95);
  for (var local98 = 0, list99 = [param96, param93]; local98 < list99.length; local98++) {
    var local100 = fn24(list99[local98]);
    if (local100) return fn23(local100.entry, local100.params, param95);
  }
  return "";
}
function fn23(param109, param110, param111) {
  var local112,
    local113 = record19[function (param123) {
      var local124 = String(param123 || "").toLowerCase().replace(/_/g, "-");
      return "hk" === local124 || local124.startsWith("zh-hant") || /zh-(hk|tw|mo)/.test(local124) ? "HK" : "us" === local124 || local124.startsWith("en") ? "US" : "CN";
    }(param111)],
    local114 = module_17.a(local113);
  try {
    for (local114.s(); !(local112 = local114.n()).done;) {
      var local115 = local112.value;
      if ("string" == typeof param109[local115] && param109[local115]) return fn26(param109[local115], param110);
    }
  } catch (local127) {
    local114.e(local127);
  } finally {
    local114.f();
  }
  return "";
}
function fn24(param129) {
  if ("string" != typeof param129 || !param129) return null;
  var local130 = local21.exact[param129];
  if (local130) return {
    entry: local130,
    params: {}
  };
  var local131,
    local132 = module_17.a(local21.patterns);
  try {
    var local133,
      handler134 = function () {
        var local141 = local131.value,
          local142 = local141.pattern.exec(param129);
        if (!local142) return 0;
        var record143 = {};
        return local141.indexes.forEach(function (param147, param148) {
          record143[param147] = local142[param148 + 1];
        }), {
          v: {
            entry: local141.entry,
            params: record143
          }
        };
      };
    for (local132.s(); !(local131 = local132.n()).done;) if ((local133 = handler134()) !== 0 && local133) return local133.v;
  } catch (local151) {
    local132.e(local151);
  } finally {
    local132.f();
  }
  return null;
}
function fn25(param153) {
  return param153.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function fn26(param155, param156) {
  return param156 && "object" === module_16.a(param156) ? param155.replace(/\{(\d+)\}/g, function (param159, param160) {
    var local161 = param156[param160];
    return null == local161 ? param159 : String(local161);
  }) : param155;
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
        timeRange: [local12()().subtract(24, "hours"), local12()()],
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
      var vm165 = this;
      return this.availableModules.map(function (param167) {
        return {
          value: param167.module,
          label: vm165.moduleLabel(param167.module)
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
      var vm169 = this;
      return module_10.a(module_9.a().mark(function fn171() {
        var local172;
        return module_9.a().wrap(function (param175) {
          for (;;) switch (param175.prev = param175.next) {
            case 0:
              return param175.prev = 0, param175.next = 3, module_13.c({});
            case 3:
              (local172 = param175.sent).data && local172.data.code === 0 && (vm169.availableModules = local172.data.modules || []);
              param175.next = 10;
              break;
            case 7:
              param175.prev = 7;
              param175.t0 = param175.catch(0);
              vm169.availableModules = [];
            case 10:
            case "end":
              return param175.stop();
          }
        }, fn171, null, [[0, 7]]);
      }))();
    },
    loadRuntimeLogConfig: function () {
      var vm177 = this;
      return module_10.a(module_9.a().mark(function fn179() {
        var local180;
        return module_9.a().wrap(function (param183) {
          for (;;) switch (param183.prev = param183.next) {
            case 0:
              return vm177.configLoading = true, param183.prev = 1, param183.next = 4, module_13.b();
            case 4:
              local180 = param183.sent;
              vm177.assertQueryResponse(local180);
              vm177.writeLevels = local180.data.levels || [];
              vm177.supportedWriteLevels = local180.data.supportedLevels || vm177.supportedWriteLevels;
              param183.next = 13;
              break;
            case 10:
              param183.prev = 10;
              param183.t0 = param183.catch(1);
              vm177.$message.error(vm177.$t("runtimeLog.configLoadFailed"));
            case 13:
              return param183.prev = 13, vm177.configLoading = false, param183.finish(13);
            case 16:
            case "end":
              return param183.stop();
          }
        }, fn179, null, [[1, 10, 13, 16]]);
      }))();
    },
    saveRuntimeLogConfig: function () {
      var vm185 = this;
      return module_10.a(module_9.a().mark(function fn187() {
        var local188;
        return module_9.a().wrap(function (param191) {
          for (;;) switch (param191.prev = param191.next) {
            case 0:
              if (!vm185.configSaving) {
                param191.next = 2;
                break;
              }
              return param191.abrupt("return");
            case 2:
              return vm185.configSaving = true, param191.prev = 3, param191.next = 6, module_13.e({
                levels: vm185.writeLevels
              });
            case 6:
              local188 = param191.sent;
              vm185.assertQueryResponse(local188);
              vm185.writeLevels = local188.data.levels || [];
              vm185.$message.success(vm185.$t("runtimeLog.configSaveSuccess"));
              param191.next = 15;
              break;
            case 12:
              param191.prev = 12;
              param191.t0 = param191.catch(3);
              vm185.$message.error(vm185.$t("runtimeLog.configSaveFailed"));
            case 15:
              return param191.prev = 15, vm185.configSaving = false, param191.finish(15);
            case 18:
            case "end":
              return param191.stop();
          }
        }, fn187, null, [[3, 12, 15, 18]]);
      }))();
    },
    loadDeviceTree: function () {
      var vm193 = this;
      return module_10.a(module_9.a().mark(function fn195() {
        var local196;
        return module_9.a().wrap(function (param199) {
          for (;;) switch (param199.prev = param199.next) {
            case 0:
              return vm193.deviceTreeLoading = true, param199.prev = 1, param199.next = 4, module_14.j();
            case 4:
              (local196 = param199.sent).data.code === 0 && (vm193.deviceTreeData = local196.data.list || []);
              param199.next = 10;
              break;
            case 8:
              param199.prev = 8;
              param199.t0 = param199.catch(1);
            case 10:
              return param199.prev = 10, vm193.deviceTreeLoading = false, param199.finish(10);
            case 13:
            case "end":
              return param199.stop();
          }
        }, fn195, null, [[1, 8, 10, 13]]);
      }))();
    },
    onDeviceTreeCheck: function () {
      this.query();
    },
    load: function () {
      var vm201 = this;
      return module_10.a(module_9.a().mark(function fn203() {
        var local204;
        return module_9.a().wrap(function (param207) {
          for (;;) switch (param207.prev = param207.next) {
            case 0:
              if (!vm201.loading) {
                param207.next = 2;
                break;
              }
              return param207.abrupt("return");
            case 2:
              return vm201.refreshRollingTimeRange(), vm201.loading = true, param207.prev = 4, param207.next = 7, module_13.d(vm201.queryParams(vm201.pagination.current, vm201.pagination.pageSize));
            case 7:
              local204 = param207.sent;
              vm201.assertQueryResponse(local204);
              vm201.rows = local204.data.list || [];
              vm201.pagination.total = local204.data.total || 0;
              vm201.stats = local204.data.stats || {
                totalCount: 0,
                activeCount: 0,
                errorCount: 0
              };
              param207.next = 17;
              break;
            case 14:
              param207.prev = 14;
              param207.t0 = param207.catch(4);
              vm201.$message.error(vm201.$t("runtimeLog.queryFailed"));
            case 17:
              return param207.prev = 17, vm201.loading = false, param207.finish(17);
            case 20:
            case "end":
              return param207.stop();
          }
        }, fn203, null, [[4, 14, 17, 20]]);
      }))();
    },
    query: function () {
      this.pagination.current = 1;
      this.load();
    },
    queryParams: function (param209, param210) {
      var local211 = this.filters.timeRange || [];
      return {
        page: param209,
        pageSize: param210,
        startTime: local211[0] ? local211[0].format("YYYY-MM-DD HH:mm:ss") : "",
        endTime: local211[1] ? local211[1].format("YYYY-MM-DD HH:mm:ss") : "",
        level: this.filters.level,
        module: this.filters.module,
        deviceUUIDs: this.filters.deviceUUIDs || [],
        status: this.filters.status,
        keyword: this.filters.keyword
      };
    },
    refreshRollingTimeRange: function () {
      if (this.rollingTimeRange) {
        var local215 = local12()();
        this.filters.timeRange = [local215.clone().subtract(24, "hours"), local215];
      }
    },
    markTimeRangeCustom: function () {
      this.rollingTimeRange = false;
    },
    assertQueryResponse: function (param217) {
      if (!param217.data || param217.data.code !== 0) throw new Error(param217.data && param217.data.message);
    },
    download: function () {
      var vm219 = this;
      return module_10.a(module_9.a().mark(function fn221() {
        var local222, local223, local224, local225, local226, local227, local228, local229, local230, local231, local232;
        return module_9.a().wrap(function (param245) {
          for (;;) switch (param245.prev = param245.next) {
            case 0:
              if (!vm219.exporting) {
                param245.next = 2;
                break;
              }
              return param245.abrupt("return");
            case 2:
              return vm219.refreshRollingTimeRange(), vm219.exporting = true, param245.prev = 4, local223 = 200, param245.next = 8, module_13.d(vm219.queryParams(1, local223));
            case 8:
              local224 = param245.sent;
              vm219.assertQueryResponse(local224);
              local225 = local224.data.total || 0;
              local226 = new Map((local224.data.list || []).map(function (param247) {
                return [param247.id, param247];
              }));
              local227 = Math.ceil(local225 / local223);
              local228 = 2;
            case 14:
              if (!(local228 <= local227)) {
                param245.next = 23;
                break;
              }
              return param245.next = 17, module_13.d(vm219.queryParams(local228, local223));
            case 17:
              local229 = param245.sent;
              vm219.assertQueryResponse(local229);
              (local229.data.list || []).forEach(function (param249) {
                return local226.set(param249.id, param249);
              });
            case 20:
              local228 += 1;
              param245.next = 14;
              break;
            case 23:
              if ((local230 = Array.from(local226.values())).length) {
                param245.next = 27;
                break;
              }
              return vm219.$message.info(vm219.$t("runtimeLog.noDataToDownload")), param245.abrupt("return");
            case 27:
              return local231 = local230.map(function (param251) {
                return {
                  lastSeenAt: vm219.formatTime(param251.lastSeenAt),
                  firstSeenAt: vm219.formatTime(param251.firstSeenAt),
                  resolvedAt: vm219.formatTime(param251.resolvedAt),
                  level: vm219.levelLabel(param251.level),
                  module: param251.module,
                  message: vm219.eventMessage(param251),
                  eventCode: param251.eventCode,
                  deviceName: param251.deviceName || "",
                  deviceUuid: param251.deviceUuid || "",
                  remoteAddress: param251.remoteAddress || "",
                  occurrenceCount: param251.occurrenceCount,
                  status: vm219.statusLabel(param251.status),
                  errorDetail: param251.errorDetail || "",
                  context: vm219.formatContext(param251.contextJson)
                };
              }), local222 = {}, module_8.a(module_8.a(module_8.a(module_8.a(module_8.a(module_8.a(module_8.a(module_8.a(module_8.a(module_8.a(local222, vm219.$t("runtimeLog.lastSeenAt"), "lastSeenAt"), vm219.$t("runtimeLog.firstSeenAt"), "firstSeenAt"), vm219.$t("runtimeLog.resolvedAt"), "resolvedAt"), vm219.$t("runtimeLog.level"), "level"), vm219.$t("runtimeLog.module"), "module"), vm219.$t("runtimeLog.message"), "message"), vm219.$t("runtimeLog.eventCode"), "eventCode"), vm219.$t("runtimeLog.device"), "deviceName"), vm219.$t("runtimeLog.deviceUuid"), "deviceUuid"), vm219.$t("runtimeLog.remoteAddress"), "remoteAddress"), local232 = module_8.a(module_8.a(module_8.a(module_8.a(local222, vm219.$t("runtimeLog.occurrenceCount"), "occurrenceCount"), vm219.$t("runtimeLog.status"), "status"), vm219.$t("runtimeLog.errorDetail"), "errorDetail"), vm219.$t("runtimeLog.context"), "context"), param245.next = 31, module_15.a(local231, local232, "".concat(vm219.$t("runtimeLog.exportFileName"), "-").concat(local12()().format("YYYYMMDD-HHmmss")));
            case 31:
              param245.next = 36;
              break;
            case 33:
              param245.prev = 33;
              param245.t0 = param245.catch(4);
              vm219.$message.error(vm219.$t("runtimeLog.downloadFailed"));
            case 36:
              return param245.prev = 36, vm219.exporting = false, param245.finish(36);
            case 39:
            case "end":
              return param245.stop();
          }
        }, fn221, null, [[4, 33, 36, 39]]);
      }))();
    },
    handleTableChange: function (param253) {
      this.pagination.current = param253.current;
      this.pagination.pageSize = param253.pageSize;
      this.load();
    },
    configureAutoRefresh: function (param255) {
      var vm256 = this;
      this.clearRefreshTimer();
      param255 && (this.refreshTimer = window.setInterval(function () {
        return vm256.load();
      }, 15000));
    },
    clearRefreshTimer: function () {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    showDetails: function (param259) {
      this.selected = param259;
      this.drawerVisible = true;
    },
    eventMessage: function (param261) {
      return param261 && (fn22(param261.eventCode, this.eventParams(param261), this.currentLocale(), param261.message) || param261.message || param261.eventCode) || "";
    },
    eventParams: function (param263) {
      var local264 = this.parseContext(param263.contextJson);
      return local264 && local264.params || {};
    },
    currentLocale: function () {
      return this.$i18n && this.$i18n.locale ? this.$i18n.locale : "undefined" != typeof localStorage && localStorage.getItem("lang") || "CN";
    },
    levelLabel: function (param267) {
      var record268 = {
        ERROR: "error",
        WARNING: "warning",
        INFO: "info",
        DEBUG: "debug"
      };
      return record268[param267] ? this.$t("runtimeLog.".concat(record268[param267])) : param267;
    },
    levelColor: function (param271) {
      return {
        ERROR: "red",
        WARNING: "orange",
        INFO: "blue",
        DEBUG: "default"
      }[param271] || "default";
    },
    moduleLabel: function (param273) {
      return "flow" === param273 || "video" === param273 ? this.$t("runtimeLog.".concat(param273)) : {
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
      }[param273] || param273;
    },
    statusLabel: function (param275) {
      return "active" === param275 ? this.$t("runtimeLog.active") : this.$t("runtimeLog.resolved");
    },
    formatTime: function (param277) {
      return param277 ? local12()(param277).format("YYYY-MM-DD HH:mm:ss") : "-";
    },
    formatContext: function (param279) {
      var local280 = this.parseContext(param279);
      return local280 ? JSON.stringify(local280, null, 2) : param279 || "-";
    },
    parseContext: function (param283) {
      if (!param283) return null;
      try {
        return JSON.parse(param283);
      } catch (local285) {
        return null;
      }
    }
  }
};</script>
<style src="@/styles/chunks/chunk-df2dd9fc.css"></style>
<style src="@/styles/chunks/chunk-6a3298eb.css"></style>
